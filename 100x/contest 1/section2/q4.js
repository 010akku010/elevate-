const roles={ admin:["read","write"], user:["read"], staff: ["write"]};

const checkRole="user";
const action="write";

for (key in roles)
{
    if (key === checkRole)
    {
        console.log(roles[key].includes(action));
    }
}