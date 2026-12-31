//! cargo run -p nodus-compute --example quickstart   (NODUS_API_KEY in the environment)
use nodus_compute::*;

fn main() -> Result<()> {
    let nodus = BlockingClient::from_env()?;
    let sbx = nodus.sandbox().create(SandboxCreateInput { template: Some("base".into()), timeout_seconds: Some(120) })?;
    let id = sbx["sandboxID"].as_str().unwrap_or_default().to_string();
    println!("created {id}");
    let work = (|| -> Result<()> {
        let r = nodus.sandbox().run_command(SandboxRunCommandInput {
            sandbox_id: id.clone(),
            command: "echo hello from $(uname -s) && python3 -c 'print(6*7)'".into(),
            ..Default::default()
        })?;
        println!("exit {:?} {}", r.exit_code, r.stdout.unwrap_or_default().trim());
        nodus.sandbox().write_file(SandboxWriteFileInput {
            sandbox_id: id.clone(), path: "/tmp/hello.txt".into(), content: "hi from rust".into(), ..Default::default()
        })?;
        let f = nodus.sandbox().read_file(SandboxReadFileInput { sandbox_id: id.clone(), path: "/tmp/hello.txt".into(), ..Default::default() })?;
        println!("read {}", f.content.unwrap_or_default());
        Ok(())
    })();
    nodus.sandbox().kill(SandboxKillInput { sandbox_id: id.clone() })?;
    println!("killed {id}");
    if let Err(e) = &work {
        eprintln!("nodus error {} {} {} {}", e.status, e.code, e.message, e.retryable);
    }
    work
}
