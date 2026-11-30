using backend.Services;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();
builder.Services.AddScoped<JsonProductService>();

builder.Services.AddCors(options =>
{
    options.AddPolicy("ReactCors", policy =>
        policy.WithOrigins("http://localhost:5173")
              .AllowAnyHeader()
              .AllowAnyMethod());
});

var app = builder.Build();

app.UseCors("ReactCors");
app.MapControllers();

app.Run("http://localhost:5050");
