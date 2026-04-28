using Microsoft.Extensions.DependencyInjection;
using ProcurePay.Application;

namespace ProcurePay.Application.Tests;

public sealed class ApplicationDependencyTests
{
    [Fact]
    public void AddApplication_ReturnsServiceCollection()
    {
        var services = new ServiceCollection();

        var result = services.AddApplication();

        Assert.Same(services, result);
    }
}
