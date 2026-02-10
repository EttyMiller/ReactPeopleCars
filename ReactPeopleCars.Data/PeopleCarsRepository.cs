using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ReactPeopleCars.Data
{
    public class PeopleCarsRepository
    {
        private readonly string _connectionString;

        public PeopleCarsRepository(string connectionString)
        {
            _connectionString = connectionString;
        }

        public List<Person> GetPeople()
        {
            using var ctx = new PeopleDataContext(_connectionString);
            return ctx.People.Include(p => p.MyCars).ToList();
        }

        public List<Person> SearchPeople(string searchText)
        {
            searchText = searchText.ToLower();
            using var ctx = new PeopleDataContext(_connectionString);
            return ctx.People.Where(p =>
            p.FirstName.ToLower().Contains(searchText) ||
            p.LastName.ToLower().Contains(searchText) ||
            p.Age.ToString().Contains(searchText)
            ).ToList();
        }

        public void AddPerson(Person person)
        {
            using var ctx = new PeopleDataContext(_connectionString);
            ctx.People.Add(person);
            ctx.SaveChanges();
        }

        public Person GetPersonById(int id)
        {
            using var ctx = new PeopleDataContext(_connectionString);
            return ctx.People.FirstOrDefault(p => p.Id == id);
        }

        public void AddCar(Car car)
        {
            using var ctx = new PeopleDataContext(_connectionString);
            ctx.Cars.Add(car);
            ctx.SaveChanges();
        }

        public List<Car> GetPersonsCars(int personId)
        {
            using var ctx = new PeopleDataContext(_connectionString);
            return ctx.Cars.Where(c => c.PersonId == personId).ToList();
        }

        public void DeleteCars(List<Car> cars)
        {
            using var ctx = new PeopleDataContext(_connectionString);
            foreach (Car car in cars)
            {
                ctx.Cars.Remove(car);
            }
            ctx.SaveChanges();
        }
    }
}
