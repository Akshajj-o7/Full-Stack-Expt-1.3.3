import React from "react";

// Base Class
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  introduce() {
    return `Hello, my name is ${this.name}.`;
  }
}

// Student Class
class Student extends Person {
  constructor(name, age, major) {
    super(name, age);
    this.major = major;
  }

  introduce() {
    return `${super.introduce()} I'm studying ${this.major}.`;
  }
}

// Teacher Class
class Teacher extends Person {
  constructor(name, age, subject) {
    super(name, age);
    this.subject = subject;
  }

  introduce() {
    return `${super.introduce()} I teach ${this.subject}.`;
  }
}

function App() {
  // Polymorphism demonstration
  const people = [
    new Person("Alex Johnson", 30),
    new Student("Emma Watson", 20, "Computer Science"),
    new Teacher("Dr. James Wilson", 45, "Mathematics"),
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-4xl font-bold text-center mb-8">
        Person Class Hierarchy
      </h1>

      <div className="max-w-2xl mx-auto space-y-6">
        {people.map((person, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-xl shadow-md"
          >
            <h2 className="text-xl font-semibold">
              {person.name} ({person.constructor.name})
            </h2>
            <p className="text-gray-600">Age: {person.age}</p>
            <p className="italic mt-2">{person.introduce()}</p>

            {person instanceof Student && (
              <p className="mt-2 font-medium">
                Major: {person.major}
              </p>
            )}

            {person instanceof Teacher && (
              <p className="mt-2 font-medium">
                Teaching: {person.subject}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
