// go run ./examples/quickstart   (from the go/ directory, NODUS_API_KEY in the environment)
package main

import (
	"context"
	"errors"
	"fmt"
	"os"
	"strings"

	nodus "github.com/nodus-compute/sdk/go/v2"
)

func main() {
	ctx := context.Background()
	c := nodus.NewClient()
	sbx, err := c.Sandbox.Create(ctx, nodus.SandboxCreateInput{Template: nodus.Ptr("base"), TimeoutSeconds: nodus.Ptr(int64(120))})
	if err != nil {
		fail(err)
	}
	id, _ := (*sbx)["sandboxID"].(string)
	fmt.Println("created", id)
	defer func() {
		if _, err := c.Sandbox.Kill(ctx, nodus.SandboxKillInput{SandboxID: id}); err == nil {
			fmt.Println("killed", id)
		}
	}()
	r, err := c.Sandbox.RunCommand(ctx, nodus.SandboxRunCommandInput{SandboxID: id, Command: "echo hello from $(uname -s) && python3 -c 'print(6*7)'"})
	if err != nil {
		fail(err)
	}
	fmt.Println("exit", *r.ExitCode, strings.TrimSpace(*r.Stdout))
	if _, err := c.Sandbox.WriteFile(ctx, nodus.SandboxWriteFileInput{SandboxID: id, Path: "/tmp/hello.txt", Content: "hi from go"}); err != nil {
		fail(err)
	}
	f, err := c.Sandbox.ReadFile(ctx, nodus.SandboxReadFileInput{SandboxID: id, Path: "/tmp/hello.txt"})
	if err != nil {
		fail(err)
	}
	fmt.Println("read", *f.Content)
}

func fail(err error) {
	var ne *nodus.Error
	if errors.As(err, &ne) {
		fmt.Fprintln(os.Stderr, "nodus error", ne.Status, ne.Code, ne.Message, ne.Retryable)
	} else {
		fmt.Fprintln(os.Stderr, err)
	}
	os.Exit(1)
}
