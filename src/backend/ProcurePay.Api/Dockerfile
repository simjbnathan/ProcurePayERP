FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src

COPY NuGet.config ./
COPY ProcurePayErp.sln ./
COPY src/backend/ProcurePay.Domain/ProcurePay.Domain.csproj src/backend/ProcurePay.Domain/
COPY src/backend/ProcurePay.Application/ProcurePay.Application.csproj src/backend/ProcurePay.Application/
COPY src/backend/ProcurePay.Infrastructure/ProcurePay.Infrastructure.csproj src/backend/ProcurePay.Infrastructure/
COPY src/backend/ProcurePay.Api/ProcurePay.Api.csproj src/backend/ProcurePay.Api/
RUN dotnet restore src/backend/ProcurePay.Api/ProcurePay.Api.csproj --configfile NuGet.config

COPY src/backend/ src/backend/
RUN dotnet publish src/backend/ProcurePay.Api/ProcurePay.Api.csproj -c Release -o /app/publish --no-restore

FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS runtime
WORKDIR /app
COPY --from=build /app/publish .
EXPOSE 8080
ENTRYPOINT ["dotnet", "ProcurePay.Api.dll"]
