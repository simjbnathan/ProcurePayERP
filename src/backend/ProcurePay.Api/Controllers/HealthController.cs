using Microsoft.AspNetCore.Mvc;

namespace ProcurePay.Api.Controllers;

[ApiController]
[Route("health")]
public sealed class HealthController : ControllerBase
{
    [HttpGet]
    public IActionResult Get()
    {
        return Ok(new HealthResponse("Healthy"));
    }
}

public sealed record HealthResponse(string Status);
