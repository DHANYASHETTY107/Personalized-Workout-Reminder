function WorkOutReminder(timeString){
    let [time, period] = timeString.split(' ');
    
    let timesplit=time.split(':')
    let hours=parseInt(timesplit[0])
    

    if (period === 'PM' && hours !== 12) {
        hours += 12;
    }
    if (period === 'AM' && hours === 12) {
        hours = 0;
    }

    if (hours >= 5 && hours < 9) {
        return "cardio session";
    } else if (hours >= 9 && hours < 12) {
        return "strength training";
    } else if (hours >= 12 && hours < 17) {
        return "yoga and flexibility";
    } else if (hours >= 17 && hours < 20) {
        return "high-intensity interval training";
    } else if (hours >= 20) {
        return "light stretching and cool down";
    } else {
        return "No Workout suggestion";
    }
}


console.log(WorkOutReminder("06:30 AM")); 
console.log(WorkOutReminder("10:15 AM")); 
console.log(WorkOutReminder("03:00 PM")); 
console.log(WorkOutReminder("05:45 PM")); 
console.log(WorkOutReminder("09:10 PM")); 