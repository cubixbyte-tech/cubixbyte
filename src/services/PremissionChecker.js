import { useSelector } from 'react-redux'



export const PremissionChecker = (user,permissionName) => {
    if (user) {
        return user?.role[0]?.permissions.some(permission => permission.name.toLowerCase() === permissionName.toLowerCase());
    }


};



