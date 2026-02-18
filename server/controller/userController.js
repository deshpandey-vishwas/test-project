export const Welcome = (req, res) => {
    try {

        const greet = 'Hi, Welcome'

        return res.status(200).json({
            success: true,
            message: greet
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Server Error"
        })
    }
}