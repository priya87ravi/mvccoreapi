using System.Text.Json;
using backend.Models;

namespace backend.Services;

public class JsonProductService
{
    private readonly string _filePath;
    private readonly JsonSerializerOptions _jsonOptions = new()
    {
        PropertyNameCaseInsensitive = true,
        WriteIndented = true
    };

    public JsonProductService(IWebHostEnvironment env)
    {
        _filePath = Path.Combine(env.ContentRootPath, "Data", "products.json");
    }

    public async Task<List<Product>> GetAllAsync()
    {
        if (!File.Exists(_filePath)) return [];
        var json = await File.ReadAllTextAsync(_filePath);
        return JsonSerializer.Deserialize<List<Product>>(json, _jsonOptions) ?? [];
    }

    public async Task<Product?> GetByIdAsync(int id)
    {
        var products = await GetAllAsync();
        return products.FirstOrDefault(p => p.Id == id);
    }

    public async Task<Product> AddAsync(Product newProduct)
    {
        var products = await GetAllAsync();
        newProduct.Id = products.Count > 0 ? products.Max(p => p.Id) + 1 : 1;
        products.Add(newProduct);
        await SaveAsync(products);
        return newProduct;
    }

    public async Task<bool> UpdateAsync(int id, Product updated)
    {
        var products = await GetAllAsync();
        var index = products.FindIndex(p => p.Id == id);
        if (index == -1) return false;

        updated.Id = id;
        products[index] = updated;
        await SaveAsync(products);
        return true;
    }

    public async Task<bool> DeleteAsync(int id)
    {
        var products = await GetAllAsync();
        var removed = products.RemoveAll(p => p.Id == id);
        if (removed == 0) return false;

        await SaveAsync(products);
        return true;
    }

    private async Task SaveAsync(List<Product> products)
    {
        var updatedJson = JsonSerializer.Serialize(products, _jsonOptions);
        await File.WriteAllTextAsync(_filePath, updatedJson);
    }
}
