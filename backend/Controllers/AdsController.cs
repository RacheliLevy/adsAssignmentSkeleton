using Microsoft.AspNetCore.Mvc;
using AdsApi.Models;
using AdsApi.Services;

namespace AdsApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AdsController : ControllerBase
    {
        private readonly AdService _service;
        public AdsController(AdService service) => _service = service;

        [HttpGet]
        public ActionResult<IEnumerable<Advertisement>> GetAll() => Ok(_service.GetAll());

        [HttpGet("{id}")]
        public ActionResult<Advertisement?> Get(Guid id)
        {
            var ad = _service.Get(id);
            if (ad == null) return NotFound();
            return Ok(ad);
        }

        [HttpPost]
        public ActionResult<Advertisement> Create([FromBody] Advertisement ad)
        {
            var created = _service.Create(ad);
            return CreatedAtAction(nameof(Get), new { id = created.Id }, created);
        }

        [HttpPut("{id}")]
        public ActionResult Update(Guid id, [FromBody] Advertisement ad)
        {
            var ok = _service.Update(id, ad);
            if (!ok) return NotFound();
            return NoContent();
        }

        [HttpDelete("{id}")]
        public ActionResult Delete(Guid id)
        {
            var ok = _service.Delete(id);
            if (!ok) return NotFound();
            return NoContent();
        }
    }
}
