using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using ProcurePay.Infrastructure.Persistence;

namespace ProcurePay.Infrastructure;

public static class DependencyInjection
{
    public static IServiceCollection AddInfrastructure(
        this IServiceCollection services,
        IConfiguration configuration)
    {
        var connectionString = configuration.GetConnectionString("DefaultConnection")
            ?? "Server=localhost,14333;Database=ProcurePayErp;User Id=sa;Password=ProcurePay_dev_2026!;TrustServerCertificate=True;Encrypt=True";

        services.AddDbContext<ProcurePayDbContext>(options =>
        {
            options.UseSqlServer(connectionString);
        });

        return services;
    }
}
