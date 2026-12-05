use axum::{Json, Router, routing::get};
use serde::Serialize;

#[derive(Serialize)]
struct Health {
    status: bool,
}

async fn health() -> Json<Health> {
    Json(Health { status: true })
}

#[tokio::main]
async fn main() {
    let rs = mail_core::add(2, 3);
    println!("res: {}", rs);
    let app = Router::new().route("/api/health", get(health));

    let listener = tokio::net::TcpListener::bind("0.0.0.0:3000").await.unwrap();
    println!("Listening on http://localhost:3000");
    axum::serve(listener, app).await.unwrap();
}
