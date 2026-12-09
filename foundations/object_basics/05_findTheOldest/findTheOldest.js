const findTheOldest = function(people) {
    let altestePersonStelle = 0;
    let alter = 0;
    let alterAPerson = 0;
    for (let i = 0; i < people.length; i++) {
        if (people[i].yearOfDeath == null) {
            alter = 2026 - people[i].yearOfBirth;
        } else {

            alter = people[i].yearOfDeath - people[i].yearOfBirth;
        }
        if(alter > alterAPerson){
            alterAPerson = alter;
            altestePersonStelle = i;
        }
    }
    return people[altestePersonStelle];
};

// Do not edit below this line
module.exports = findTheOldest;
