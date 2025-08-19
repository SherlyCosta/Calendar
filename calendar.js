const monthYear= document.getElementById("monthYear");
        const calendarDays=document.getElementById("calendarDays");
        let date=new Date();

        function renderCalendar(){
            const year= date.getFullYear();
            const month= date.getMonth();
            const firstDay=new Date(year, month, 1).getDay();//creates a Date object for the 1st day of the given year and month. Ex: new Date(2025, 0, 1) → January 1, 2025. getDay() → returns the day of the week as a number (0 = Sunday, 1 = Monday, ..., 6 = Saturday). So firstDay tells you which weekday the month starts on.
            const lastDate= new Date(year, month+1, 0).getDate();//creates a Date object for the 0th day of the next month, which actually means the last day of the current month. Ex: new Date(2025, 1, 0) → January 31, 2025.    .getDate() → returns the day of the month (like 28, 30, or 31). So lastDate gives you how many days the month has.

            // console.log({year},{month},{firstDay},{lastDate});
            calendarDays.innerHTML="";
            monthYear.innerText=`${date.toLocaleString("default", {month:"short", })} ${year}`;
            

            for (let i = 0; i < firstDay; i++){
                calendarDays.innerHTML+= '<div class="empty"></div>'
            }

            for (let ld = 1; ld <= lastDate; ld++) {
                const today= new Date();   
                const isToday = ld === today.getDate() && year === today.getFullYear() && month === today.getMonth();

                calendarDays.innerHTML+=`<div class="${isToday ? "today": ""}">${ld}</div>`;
            }
        }

        function previousMonth(){
            date.setMonth(date.getMonth() -1); //-1 refers to previous month
            renderCalendar();
        }

        function nextMonth(){
            date.setMonth(date.getMonth() +1); //+1 refers to next month
            renderCalendar();
        }
        renderCalendar();