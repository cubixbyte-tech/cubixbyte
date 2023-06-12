const CurrentUser = JSON.parse(localStorage.getItem("userDetails"));

export const PremissionChecker = (permissionName) => {
 return CurrentUser.role[0].permissions.some(permission => permission.name.toLowerCase() === permissionName.toLowerCase());
};
