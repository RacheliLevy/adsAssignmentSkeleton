using System.Text.Json;
using AdsApi.Models;

namespace AdsApi.Services
{
    public class AdService
    {
        private readonly string _filePath = Path.Combine(AppContext.BaseDirectory, "ads.json");
        private readonly object _lock = new();

        private List<Advertisement> _ads = new();

        public AdService()
        {
            Load();
        }

        private void Load()
        {
            lock (_lock)
            {
                if (!File.Exists(_filePath))
                {
                    _ads = new List<Advertisement>();
                    Save();
                    return;
                }
                var json = File.ReadAllText(_filePath);
                try
                {
                    _ads = JsonSerializer.Deserialize<List<Advertisement>>(json) ?? new List<Advertisement>();
                }
                catch
                {
                    _ads = new List<Advertisement>();
                }
            }
        }

        private void Save()
        {
            lock (_lock)
            {
                var json = JsonSerializer.Serialize(_ads, new JsonSerializerOptions { WriteIndented = true });
                File.WriteAllText(_filePath, json);
            }
        }

        public IEnumerable<Advertisement> GetAll() => _ads.OrderByDescending(a => a.CreatedAt);

        public Advertisement? Get(Guid id) => _ads.FirstOrDefault(a => a.Id == id);

        public Advertisement Create(Advertisement ad)
        {
            ad.Id = Guid.NewGuid();
            ad.CreatedAt = DateTime.UtcNow;
            _ads.Add(ad);
            Save();
            return ad;
        }

        public bool Update(Guid id, Advertisement input)
        {
            var existing = Get(id);
            if (existing == null) return false;
            existing.Title = input.Title;
            existing.Description = input.Description;
            existing.Price = input.Price;
            existing.Latitude = input.Latitude;
            existing.Longitude = input.Longitude;
            Save();
            return true;
        }

        public bool Delete(Guid id)
        {
            var existing = Get(id);
            if (existing == null) return false;
            _ads.Remove(existing);
            Save();
            return true;
        }
    }
}
