
function getUser(req, res) {
    res.status(200).json({
        data: {
            name: "nishant",
            email: "nishant@example.com",
            age: 24
        }
    });
}

function getUsers(req, res) {
    res.status(200).json({
        message: "All users fetched successfully"
    });
}

function createUser(req, res) {
    res.status(201).json({
        message: "User created successfully"
    });
}

function updateUser(req, res) {
    res.status(200).json({
        message: "User updated successfully"
    });
}

function deleteUser(req, res) {
    res.status(200).json({
        message: "User deleted successfully"
    });
}

function blockUser(req, res) {
    res.status(200).json({
        message: "User blocked successfully"
    });
}

export default {
    getUser,
    getUsers,
    createUser,
    updateUser,
    deleteUser,
    blockUser
};

