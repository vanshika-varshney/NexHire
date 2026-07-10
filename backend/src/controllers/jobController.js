const Job = require("../models/job");

const createJob = async (req, res) => {

    try {

        const {
            title,
            company,
            location,
            salary,
            description,
            skills,
            deadline
        } = req.body;

        const job = await Job.create({

            title,
            company,
            location,
            salary,
            description,
            skills,
            deadline,

            createdBy: req.user.id

        });

        return res.status(201).json({
            success: true,
            message: "Job Created Successfully",
            job
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

const getAllJobs = async (req, res) => {
    try {
        const jobs = await Job.find().populate("createdBy", "name email");

        return res.status(200).json({
            success: true,
            jobs
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

const getSingleJob = async (req, res) => {

    try {

        const job = await Job.findById(req.params.id);

        if (!job) {
            return res.status(404).json({
                success: false,
                message: "Job Not Found"
            });
        }

        return res.status(200).json({
            success: true,
            job
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

module.exports = {
    createJob,
    getAllJobs,
    getSingleJob
};