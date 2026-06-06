export const authorize = (req, res, next) => {
    try {
        if( req.user.role !== 'admin'){
            return res.status(403).send({error: 'Access denied'});
        }
        next();
    }catch (e) {
        console.error(e.message);
        return res.status(500).send({error:e.message});

    }
};