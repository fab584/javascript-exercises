const findTheOldest = function(people) {
    let altestePersonStelle = 0;
    let alter = 0;
    let alterAPerson = 0;
    for (let i = 0; i < people.length; i++) {
       alter = people[i].yearOfDeath - people[i].yearOfBirth;
        if(alter > alterAPerson){
            altestePersonStelle = i;
        }
    }
    return people[altestePersonStelle];
};

// Do not edit below this line
module.exports = findTheOldest;
