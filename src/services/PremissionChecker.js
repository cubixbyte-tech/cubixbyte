import { useSelector } from 'react-redux'



export const PremissionChecker = (user,permissionName) => {
    if (user) {
        console.log("user ko console krlo", user);
        return user?.role[0]?.permissions.some(permission => permission.name.toLowerCase() === permissionName.toLowerCase());
    }


};



