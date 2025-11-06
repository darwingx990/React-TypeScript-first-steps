const user = {
    name: "Ayda",
    lastname: "Andrade",
    imageUrl: 'https://i.imgur.com/yXOvdOSs.jpg',
    imageSize: 90
}

export function Profile() {
    return (
        <>
            <h1>Hello <br />{user.name} {user.lastname}  </h1>
            <img src={user.imageUrl} alt="ProfilePicture"
                style={{
                    // paddingLeft: 40,
                    width: user.imageSize,
                    height: user.imageSize,
                    borderRadius: 40
                }}
            />
        </>
    );
}
