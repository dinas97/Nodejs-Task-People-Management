const yargs = require('yargs/yargs');
const { hideBin } = require('yargs/helpers');
const data = require('./data');

yargs(hideBin(process.argv))
  .command({
    command: 'add',
    describe:
      'This command allows you to add a new person (id, first name, last name, city, age)',
    builder: {
      id: {
        describe:
          'The unique ID of the person (number). Must not duplicate existing IDs.',
        demandOption: true,
        type: 'number',
      },
      fname: {
        describe: 'The first name of the person (string).',
        demandOption: true,
        type: 'string',
      },
      lname: {
        describe: 'The last name of the person (string).',
        demandOption: true,
        type: 'string',
      },
      city: {
        describe: 'The city where the person lives (string).',
        demandOption: true,
        type: 'string',
      },
      age: {
        describe: 'The age of the person (number).',
        demandOption: true,
        type: 'number',
      },
    },
    handler: (x) => {
      data.addPerson(x.id, x.fname, x.lname, x.city, x.age);
    },
  })

  .command({
    command: 'view',
    describe:
      'View all information of a specific person by ID or view all people if no ID is provided',
    builder: {
      id: {
        describe: 'ID of the person to view',
        demandOption: false,
        type: 'number',
      },
    },
    handler: (x) => {
      if (x.id !== undefined) {
        data.viewPerson(x.id);
      } else {
        data.viewPerson();
      }
    },
  })
  .command({
    command: 'delete',
    describe:
      'Delete a specific person by ID or delete all people if no ID is provided',
    builder: {
      id: {
        describe: 'ID of the person to delete',
        demandOption: false,
        type: 'number',
      },
    },
    handler: (x) => {
      if (x.id !== undefined) {
        data.deletePerson(x.id);
      } else {
        data.deletePerson();
      }
    },
  })
  .command({
    command: 'list',
    describe:
      'View full name (first + last) and city of all people, or a specific person by ID',
    builder: {
      id: {
        describe: 'Optional: provide ID of a person to view only that person',
        demandOption: false,
        type: 'number',
      },
    },
    handler: (x) => {
      if (x.id !== undefined) {
        data.listPerson(x.id);
      } else {
        data.listPerson();
      }
    },
  })
  .help().argv;
