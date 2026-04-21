CREATE DATABASE day08;

    CREATE TABLE users(
        id SERIAL PRIMARY KEY,
        fullname VARCHAR(100) NOT NULL,
        create_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );


INSERT INTO users(fullname) VALUES ()