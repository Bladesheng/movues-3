## Installation

- Set up secrets:

```bash
dotnet user-secrets init

dotnet user-secrets set "TmdbApiKey" "xxx"
```

- Copy `appsettings.Development.example.json` to `appsettings.Development.json` and set the Postgres connection string.

- Create the Postgres database:

```bash
sudo -u postgres psql -c "CREATE USER movues WITH PASSWORD 'xxx';" -c "CREATE DATABASE movues OWNER movues;"
```
