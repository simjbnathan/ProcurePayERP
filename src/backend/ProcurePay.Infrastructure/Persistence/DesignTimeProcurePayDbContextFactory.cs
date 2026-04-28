using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Design;

namespace ProcurePay.Infrastructure.Persistence;

public sealed class DesignTimeProcurePayDbContextFactory : IDesignTimeDbContextFactory<ProcurePayDbContext>
{
    public ProcurePayDbContext CreateDbContext(string[] args)
    {
        var optionsBuilder = new DbContextOptionsBuilder<ProcurePayDbContext>();
        optionsBuilder.UseSqlServer(
            "Server=localhost,14333;Database=ProcurePayErp;User Id=sa;Password=ProcurePay_dev_2026!;TrustServerCertificate=True;Encrypt=True");

        return new ProcurePayDbContext(optionsBuilder.Options);
    }
}
