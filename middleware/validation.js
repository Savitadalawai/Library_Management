const{body,validationResult}=require("express-validator")

const validateBook=[

    body("title")
      .trim()
      .notEmpty()
      .withMessage("Book title is requires.")
      .isLength({min:3})
      .withMessage("Title must contain at least 3 characters."),

    body("author")
      .trim()
      .notEmpty()
      .withMessage("Author name is required."),

    body("description")
       .optional()
       .isLength({max:500})
       .withMessage("Description connot exceed 500 characters."),

    body("published_date")
        .optional()
        .isIS08601()
        .withMessage("Invalid date format."),

    (req,res,next)=>{
        const errors=validationResult(req);

        if(!errors.isEmpty()){
            return res.status(400).json({
                success:false,
                errors:error.array()
            });
        }

        next();
    }
];

module.exports={
    validateBook
};