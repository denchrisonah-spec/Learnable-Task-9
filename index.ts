interface User {
    type: 'user';
    name: string;
    age: number;
    occupation: string;
}

interface Admin {
    type: 'admin';
    name: string;
    age: number;
    role: string;
}

export type Person = User | Admin;

export const persons: Person[] = [
    { type: 'user', name: 'Cristiano Ronaldo', age: 39, occupation: 'Striker' },
    { type: 'admin', name: 'Ronaldinho', age: 44, role: 'Playmaker' },
    { type: 'user', name: 'Lionel Messi', age: 23, occupation: 'Right Winger' },
    { type: 'admin', name: 'Diego Maradona', age: 60, role: 'Attacking Midfielder' },
    { type: 'user', name: 'Pele', age: 23, occupation: 'Forward' },
    { type: 'admin', name: 'Zinedine Zidane', age: 23, role: 'Manager' }
];

export const isAdmin = (person: Person): person is Admin => person.type === 'admin';
export const isUser = (person: Person): person is User => person.type === 'user';

export function filterPersons(persons: Person[], personType: 'user', criteria: Omit<Partial<User>, 'type'>): User[];
export function filterPersons(persons: Person[], personType: 'admin', criteria: Omit<Partial<Admin>, 'type'>): Admin[];
export function filterPersons(persons: Person[], personType: string, criteria: Partial<Person>): Person[] {
    return persons
        .filter((person) => person.type === personType)
        .filter((person) => {
            let criteriaKeys = Object.keys(criteria) as (keyof Person)[];
            return criteriaKeys.every((fieldName) => {
                return person[fieldName] === criteria[fieldName];
            });
        });
}

export const usersOfAge23 = filterPersons(persons, 'user', { age: 23 });
export const adminsOfAge23 = filterPersons(persons, 'admin', { age: 23 });

console.log('Users of age 23:');
usersOfAge23.forEach(c => console.log(` - ${c.name}`));

console.log('Admins of age 23:');
adminsOfAge23.forEach(c => console.log(` - ${c.name}`));
