---
title: "Assistant Console"
slug: "assistant"
category: "Digging Deeper"
position: 0
description: "OstroJS comes with a command line interface called Assistant. Assistant is a script that lives at the root of your application and offers you with a variety of "
---

# Assistant Console

## Introduction

OstroJS comes with a command line interface called Assistant. Assistant is a script that lives at the root of your application and offers you with a variety of useful commands to help you develop your project. You may use the list command to see a list of all possible Assistant commands:

```bash
node assistant -h
```

Every command also comes with a "help" page that lists and discusses the command's parameters and options. To see a help screen, type help before the command's name:

```bash
node assistant migrate -h
```

## Writing Commands

You can create your own custom commands in addition to the ones supplied by Assistant. Typically, commands are saved in the `app/console/commands` directory.

### Generating Commands

You may use the `make:command` Assistant command to create a new command. In the `app/console/commands` directory, this command will create a new command class. If this directory does not exist in your application, don't worry; it will be created when you execute the `make:command` Assistant command for the first time:

```bash
node assistant make:command sendEmails
```

### Command Structure

After you've created your command, you'll need to set suitable values for the class's `signature` and `description` attributes. When your command is displayed on the `list` screen, these attributes will be utilised. You can also use the `signature` attribute to describe the input expectations for your command. When your command is performed, the `handle` method will be invoked. This method is where you may put your command logic.

::: code-group
```ts [TS]
import Command from '@ostro/console/command';
import User from '~/app/models/user';
class SendEmails extends Commandn{
    
    $signature = 'mail:send';

    
    $description = 'Send a marketing email to a user';


    $arguments = [
         this.createArgument('[user]').required()
    ];
    
    $options = [
         this.createOption('--force').required()
    ];
    
    public async handle(): Promise<void> {
        let user = await User.find(this.argument('user'))
        if(this.option('force')){
        	return this.info(`Forced mail sent to user ${user.email}`)
        }
        this.info(`Mail sent to user ${user.email}`)
    }
}

export default SendEmails
```
```js [JS]
const Command = require('@ostro/console/command')
const User  = require('~/app/models/user')
class SendEmails extends Commandn{
    
    $signature = 'mail:send';

    
    $description = 'Send a marketing email to a user';


    $arguments = [
         this.createArgument('[user]').required()
    ];
    
    $options = [
         this.createOption('--force').required()
    ];
    
    async handle(){
        let user = await User.find(this.argument('user'))
        if(this.option('force')){
        	return this.info(`Forced mail sent to user ${user.email}`)
        }
        this.info(`Mail sent to user ${user.email}`)
    }
}

module.exports = SendEmails
```
:::

## Available Commands

OstroJS ships with a rich set of built-in `assistant` CLI commands for scaffolding, database migrations, caching, storage, and serverless bootstrapping. Run `node assistant --help` to list all available commands.

```bash
node assistant <command> [options]
```

#### Code Generators

Use the `make:*` commands to scaffold controllers, models, migrations, middleware, factories, seeders, resources, and custom console commands:

```bash
node assistant make:command <name>      # Create a new Assistant console command
node assistant make:controller <name>   # Create a new HTTP controller class
node assistant make:factory <name>      # Create a new model factory
node assistant make:middleware <name>   # Create a new middleware class
node assistant make:model <name>        # Create a new Eloquent model class
node assistant make:migration <name>    # Create a new database migration file
node assistant make:resource <name>     # Create a new API resource
node assistant make:seeder <name>       # Create a new database seeder class
```

#### Database & Migrations

Manage database schema migrations, seeders, and direct queries:

```bash
node assistant migrate                  # Run pending database migrations
node assistant migrate:install          # Create the migration repository table
node assistant migrate:status           # Show the status of each migration
node assistant migrate:rollback         # Rollback the last migration batch
node assistant migrate:reset            # Rollback all database migrations
node assistant migrate:refresh          # Reset and re-run all migrations
node assistant migrate:fresh            # Drop all tables and re-run all migrations
node assistant db:seed [file]           # Seed the database with records
node assistant db:query <query>         # Execute a raw database query
node assistant db:wipe                  # Drop all tables, views, and types
```

#### Cache, Session & Storage

Manage application cache, session/cache migration tables, and public storage symlinks:

```bash
node assistant cache:clear [tag]        # Flush the application cache
node assistant cache:forget <key>       # Remove a specific item from the cache
node assistant cache:table              # Create a migration for the cache table
node assistant session:table            # Create a migration for the session table
node assistant storage:link             # Create configured storage symbolic links
```

#### Application & Serverless

Generate application keys and bootstrap server or serverless entrypoints:

```bash
node assistant key:generate             # Set the application key (APP_KEY)
node assistant package:publish          # Publish package config, migrations, and assets
node assistant server:bootstrap         # Bootstrap the server application
node assistant serverless:bootstrap     # Bootstrap the serverless application
node assistant help [command]           # Display help for a specific command
```
