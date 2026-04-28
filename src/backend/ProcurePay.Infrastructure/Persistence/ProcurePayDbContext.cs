using Microsoft.EntityFrameworkCore;

namespace ProcurePay.Infrastructure.Persistence;

public sealed class ProcurePayDbContext : DbContext
{
    public ProcurePayDbContext(DbContextOptions<ProcurePayDbContext> options)
        : base(options)
    {
    }
}
