class Person {
    #name = ""
    #age = 0

    setAge(age) {
        return this.#age = age
    }

    getAge() {
        return this.#age
    }

    setName(name) {
        return this.#name = name
    }
    
    getName() {
        return this.#name
    }
}    
module.exports = Person