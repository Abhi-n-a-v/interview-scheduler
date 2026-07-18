export const formatDate=(date) =>{
    if(!date) return "";

    return new Date(date).toLocaleDateString("en-IN",{
        day:"numeric",
        month:"short",
        year:"numeric",
    });
};

export const formatTime =(time) =>{
    if(!time) return "";

    return  new Date(`1970-01-01T${time}`).toLocaleTimeString("en-IN",{
        hour:"numeric",
        minute:"2-digit",
        hour12:true,
    });
};

export const FormatDateTime=(dateTime) =>{
    if(!dateTime) return "";

    return new Date(dateTime).toLocaleDateString("en-IN",{
        day:"numeric",
        month:"short",
        year:"numeric",
        hour:"numeric",
        minute:"2-digit",
        hour12:true,
    });
};