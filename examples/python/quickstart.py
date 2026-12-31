"""python3 examples/python/quickstart.py  (NODUS_API_KEY in the environment)"""
from nodus_compute import Nodus, NodusError


def main() -> None:
    nodus = Nodus()
    sbx = nodus.sandbox.create(template="base", timeout_seconds=120)
    sid = sbx["sandboxID"]
    print("created", sid)
    try:
        r = nodus.sandbox.run_command(sandbox_id=sid, command="echo hello from $(uname -s) && python3 -c 'print(6*7)'")
        print("exit", r["exit_code"], r["stdout"].strip())
        nodus.sandbox.write_file(sandbox_id=sid, path="/tmp/hello.txt", content="hi from python")
        print("read", nodus.sandbox.read_file(sandbox_id=sid, path="/tmp/hello.txt")["content"])
    except NodusError as e:
        print("nodus error", e.status, e.code, e.message, e.retryable)
        raise
    finally:
        nodus.sandbox.kill(sandbox_id=sid)
        print("killed", sid)


if __name__ == "__main__":
    main()
