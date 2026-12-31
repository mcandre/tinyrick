.POSIX:
.SILENT:
.PHONY: \
	all \
	audit \
	build \
	cargo-check \
	clean \
	clean-cargo \
	clean-example \
	clippy \
	doc \
	install \
	itest \
	lint \
	mandoc \
	publish \
	rustfmt \
	test \
	uninstall
.IGNORE: \
	clean \
	clean-cargo \
	clean-example

all: build

audit:
	cargo audit

build:
	cargo build --release

cargo-check:
	cargo check

clean: \
	clean-cargo \
	clean-example

clean-cargo:
	cargo clean

clean-example:
	rm -f example/Cargo.lock
	rm -rf example/target

clippy:
	cargo clippy

doc:
	cargo doc

install:
	cargo install --force --path .

itest: install
	sh -c "cd example && tinyrick -l"
	sh -c "cd example && tinyrick -v"
	sh -c "cd example && tinyrick -h"
	sh -c "cd example && tinyrick"
	sh -c "cd example && VERBOSE=1 tinyrick test clippy lint build_debug build_release build doc install unit_test integration_test test uninstall clean_cargo clean"

lint: \
	cargo-check \
	clippy \
	doc \
	rustfmt

mandoc: man/man1/tinyrick.1
	mandoc -T html -O style=mandoc.css man/man1/tinyrick.1 >docs/mandoc/tinyrick.html

publish:
	cargo publish

rustfmt:
	cargo fmt

test:
	cargo test

uninstall:
	cargo uninstall tinyrick
