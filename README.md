# e-commerce-platform

This is a learning e-commerce application built with NestJS.  
The project demonstrates core NestJS principles such as **modularity**, **scalability**, and **maintainability**.

## Overview

The application is organized using NestJS modular architecture and consists of the following main modules:

- **AppModule** — root module of the app
- **UsersModule** — example of a business module
- **ConfigModule** — util module responsible for environment configuration

## App Module

`AppModule` is the root module of the application.

It is responsible for:
- composing the application
- importing business modules, like Users, and util modules, like Config

The module imports:
- `UsersModule` — business logic related to users
- `ConfigModule` — global environment configuration

Additionally, `AppModule` contains:
- `app.controller` — controller that serves basic API requests
- `app.service` — provider that handles business logic and is injected into app

## Users Module

`UsersModule` is an example of a **resource module**.  
It encapsulates all logic related to users and follows the standard NestJS resource structure.

```text
src/modules/users
├── dto/                # Data Transfer Objects for request/response validation
├── entities/           # Business entities (e.g. User entity)
├── users.controller.ts # Handles api requests
├── users.service.ts    # Contains business logic related to users
├── users.module.ts     # Module definition and combining corresponding controllers, providers and entites
```

### Responsibilities

- expose HTTP endpoints related to users

- contain user-related business logic

- isolate user domain from other parts of the application


## Config Module

ConfigModule is an infrastructure module responsible for application configuration. It handles the access to environmental variables utilizing ConfigService from @nestjs/config and provides:

- centralized access to environment variables

- support for multiple environments (local, dev)


## Main
`main.ts` is the entry point of the application. 

It creates the NestJS application instance and loads the root module (AppModule): 
```
  const app = await NestFactory.create(AppModule);
```

The application listens on the port specified in environment variables (see `.env.example`), which are provided through ConfigModule.