# Production image: docker build -t movues .

# --- build ---
FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
ENV DOTNET_CLI_TELEMETRY_OPTOUT=1
WORKDIR /src
# Restore first (cached until the project file changes), then publish.
COPY Movues.Api.csproj .
RUN dotnet restore
COPY . .
RUN dotnet publish --no-restore -c Release -o /out

# --- final: runtime only ---
FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS final
WORKDIR /app
COPY --from=build /out .
USER $APP_UID
# Listens on 8080 (ASPNETCORE_HTTP_PORTS default in the aspnet image).
ENTRYPOINT ["dotnet", "Movues.Api.dll"]
