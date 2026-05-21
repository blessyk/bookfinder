const Book = require("../models/Book")

exports.insertOne = async (req, res)=>{
    try{
        const book = await Book.create(req.body)
        res.status(201).json({
            success : true,
            message : "Book added successfully",
            data : book
        })

    }
    catch(error){
        res.status(500).json({
            success : false,
            message : error.message
        })
    }
}

exports.insertMany = async (req,res)=>{
    try{
        const books = await Book.insertMany(reqq.body)
        res.status(201).json({
            success : true,
            message : "Books added successfully",
            data : books
        })
    }
    catch(error){
        res.status(500).json({
            success : false,
            message :error.message
        })
    }
}

exports.findAll = async (req,res)=>{
    try{
        const books = await Book.find()
        res.status(200).json({
            success : true,
            count : books.length,
            data : books
        })
    }
    catch(error){
        res.status(500).json({
            success : false,
            message : error.message
        })
    }
}

exports.findOne = async (req,res)=>{
    try{
        const book = Book.findOne({_id : req.params.id})
         if (!book) {
            return res.status(404).json({
                success: false,
                message: "Book not found"
            });
        }

        res.status(200).json({
            success : true,
            data : book
        })
    }
    catch(error){
        res.status(500).json({
            success : false,
            message : error.message
        })
    }
}

exports.updateOne = async (req,res)=>{
    try{
        const result = await Book.updateOne({
            _id : req.params.id,
            $set : req.body
        })

        if(result.matchedCount ===0){
            res.status(404).json({
                success : false,
                message : "Book not found"
            })
        }

        result.status(200).json({
            success : true,
            message : "Book updated successfully",
            data : result
        })
    }
    catch(error){
        res.status(500).json({
            success: false,
            message : error.message
        })
    }
}

exports.updateMany = async (req, res) => {
    try {

        const result = await Book.updateMany(
            { category: req.body.category },
            { $set: { price: req.body.price } }
        );

        res.status(200).json({
            success: true,
            message: "Books updated successfully",
            data: result
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

exports.deleteOne = async (req, res) => {
    try {

        const result = await Book.deleteOne({
            _id: req.params.id
        });

        if (result.deletedCount === 0) {
            return res.status(404).json({
                success: false,
                message: "Book not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Book deleted successfully"
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

exports.deleteMany = async (req, res) => {
    try {

        const result = await Book.deleteMany({
            category: req.body.category
        });

        res.status(200).json({
            success: true,
            message: "Books deleted successfully",
            data: result
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};