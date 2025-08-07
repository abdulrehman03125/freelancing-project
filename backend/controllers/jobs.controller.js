const Job = require('../models/job.model');

exports.createJob = async (req, res, next) => {
  try {
    const job = await Job.create(req.body);
    res.status(201).json(job);
  } catch (error) {
    next(error);
  }
};

exports.getAllJobs = async (req, res, next) => {
  try {
    const { job_type, location, tag, sort } = req.query;
    
    const filter = {};
    if (job_type) filter.job_type = job_type;
    if (location) filter.location = location;
    if (tag) filter.tags = tag;
    
    const sortOption = {};
    if (sort === 'posting_date_desc') {
      sortOption.posting_date = -1;
    } else if (sort === 'posting_date_asc') {
      sortOption.posting_date = 1;
    }
    
    const jobs = await Job.find(filter).sort(sortOption);
    res.json(jobs);
  } catch (error) {
    next(error);
  }
};

exports.getJobById = async (req, res, next) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }
    res.json(job);
  } catch (error) {
    next(error);
  }
};

exports.updateJob = async (req, res, next) => {
  try {
    const job = await Job.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }
    
    res.json(job);
  } catch (error) {
    next(error);
  }
};

exports.deleteJob = async (req, res, next) => {
  try {
    const job = await Job.findByIdAndDelete(req.params.id);
    
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }
    
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};