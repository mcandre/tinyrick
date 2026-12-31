use tinyrick::*;

#[default_task]
fn install() {
    deps!(test);
    exec!("cargo", "install", "--force", "--path", ".");
}

#[task]
fn test() {
    exec!("cargo", "test");
}

fn main() {
    run()
}
