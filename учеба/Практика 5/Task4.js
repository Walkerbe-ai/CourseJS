let user = {
    name: 'Аким', 
    surname: 'Мустафаев', 
    lastname: 'Ринатович',
    login: 'Akimichi',
    password: 'akim2004',
    infoname: function(){alert(`${user.name},${user.surname},${user.lastname}`);},
    logpas:function(){alert(`${user.login},${user.password}`);}};

user.infoname();user.logpas();