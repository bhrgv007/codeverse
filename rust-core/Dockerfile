FROM rust:1.85-alpine AS builder
WORKDIR /app
COPY Cargo.toml Cargo.lock ./
COPY src ./src
RUN cargo build --release

FROM alpine:3.21
RUN adduser -D -H -s /sbin/nologin app
COPY --from=builder /app/target/release/codeverse-core /usr/local/bin/codeverse-core
USER app
EXPOSE 80
ENTRYPOINT ["codeverse-core", "serve"]
