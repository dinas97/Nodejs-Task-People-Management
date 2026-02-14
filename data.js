const fs = require('fs');

const addPerson = (id, fname, lname, city, age) => {
  if (typeof id !== 'number' || isNaN(id)) {
    console.log('Error: ID must be a valid number!');
    return;
  }
  if (typeof age !== 'number' || isNaN(age)) {
    console.log('Error: Age must be a valid number!');
    return;
  }
  const peopleData = readPeopleData();
  const existingId = peopleData.filter((obj) => {
    return obj.id === id;
  });

  if (existingId.length) {
    console.log('This ID is already taken. Try another one');
  } else if (peopleData.length >= 10) {
    console.log('Cannot add more than 10 people!');
    return;
  } else {
    peopleData.push({
      id: id,
      fname: fname,
      lname: lname,
      city: city,
      age: age,
    });
    savePeopleData(peopleData);
    console.log('Person added successfully!');
  }
};

const readPeopleData = () => {
  try {
    const storedData = fs.readFileSync('peopleData.json').toString();
    return JSON.parse(storedData);
  } catch {
    return [];
  }
};

const savePeopleData = (peopleData) => {
  const peopleJsonData = JSON.stringify(peopleData);
  fs.writeFileSync('peopleData.json', peopleJsonData);
};

const viewPerson = (id = -1) => {
  if (id !== -1 && (typeof id !== 'number' || isNaN(id))) {
    console.log('Error: ID must be a valid number!');
    return;
  }
  const peopleData = readPeopleData();
  if (id == -1) {
    if (peopleData.length === 0) {
      console.log('No people found!');
    } else {
      peopleData.forEach((person) => {
        console.log(
          `Id : ${person.id} - First name : ${person.fname} - Last name : ${person.lname} - Age : ${person.age} - City : ${person.city}`,
        );
      });
    }
  } else {
    const person = peopleData.find((obj) => {
      return obj.id == id;
    });
    if (person) {
      console.log(
        `Id : ${person.id} \nFirst name : ${person.fname} \nLast name : ${person.lname} \nAge : ${person.age} \nCity : ${person.city}`,
      );
    } else {
      console.log('Person not found with this ID.');
    }
  }
};

const deletePerson = (id = -1) => {
  if (id !== -1 && (typeof id !== 'number' || isNaN(id))) {
    console.log('Error: ID must be a valid number!');
    return;
  }
  const peopleData = readPeopleData();
  if (id == -1) {
    if (peopleData.length === 0) {
      console.log('No people to delete.');
    } else {
      savePeopleData([]);
      console.log('All people have been deleted.');
    }
  } else {
    const person = peopleData.find((obj) => {
      return obj.id == id;
    });
    if (person) {
      const filtered = peopleData.filter((obj) => {
        return obj.id !== id;
      });
      savePeopleData(filtered);
      console.log(`Person with ID ${id} has been deleted.`);
    } else {
      console.log(`No person found with ID ${id}.`);
    }
  }
};

const listPerson = (id = -1) => {
  if (id !== -1 && (typeof id !== 'number' || isNaN(id))) {
    console.log('Error: ID must be a valid number!');
    return;
  }
  const peopleData = readPeopleData();
  if (id == -1) {
    if (peopleData.length === 0) {
      console.log('No people found!');
    } else {
      peopleData.forEach((person) => {
        console.log(
          `Full name : ${person.fname} ${person.lname} - City : ${person.city}`,
        );
      });
    }
  } else {
    const person = peopleData.find((obj) => {
      return obj.id == id;
    });
    if (person) {
      console.log(
        `Full name : ${person.fname} ${person.lname} - City : ${person.city}`,
      );
    } else {
      console.log(`No person found with ID ${id}.`);
    }
  }
};

module.exports = {
  addPerson,
  viewPerson,
  deletePerson,
  listPerson,
};
