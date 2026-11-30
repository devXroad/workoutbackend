const DB = require("./db.json")

const getAllWorkouts = () => {
    return DB.workouts
}

const createNewWorkout = (newWorkout) => {
    const nw = DB.workouts.find((workout)=> workout.id === newWorkout.id)
    if(nw){
        return
    }
    DB.workouts.push(nw)
    return nw;
};

module.exports = {getAllWorkouts, createNewWorkout}