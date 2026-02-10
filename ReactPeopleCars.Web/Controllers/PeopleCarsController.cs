using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using ReactPeopleCars.Data;
using ReactPeopleCars.Web.Models;

namespace ReactPeopleCars.Web.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class PeopleCarsController : ControllerBase
    {
        private readonly string _connectionString;

        public PeopleCarsController(IConfiguration configuration)
        {
            _connectionString = configuration.GetConnectionString("Constr");
        }

        [Route("getall")]
        public List<Person> GetPeopleCars()
        {
            var repo = new PeopleCarsRepository(_connectionString);
            return repo.GetPeople();
        }

        [Route("addperson")]
        [HttpPost]
        public void AddPerson(Person person)
        {
            var repo = new PeopleCarsRepository(_connectionString);
            repo.AddPerson(person);
        }

        [Route("getperson")]
        public Person GetPerson(string id)
        {
            var repo = new PeopleCarsRepository(_connectionString);
            return repo.GetPersonById(int.Parse(id));
        }

        [Route("addcar")]
        [HttpPost]
        public void AddCar(Car car)
        {
            var repo = new PeopleCarsRepository(_connectionString);
            repo.AddCar(car);
        }

        [Route("getcars")]
        public List<Car> GetCars(string personId)
        {
            var repo = new PeopleCarsRepository(_connectionString);
            return repo.GetPersonsCars(int.Parse(personId));
        }

        [Route("deletecars")]
        [HttpPost]
        public void DeleteCars(List<Car> cars)
        {
            var repo = new PeopleCarsRepository(_connectionString);
            repo.DeleteCars(cars);
        }
    }
}
