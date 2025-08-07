const express = require('express');
const router = express.Router();

const { createJob, getAllJobs, getJobById, updateJob, deleteJob } = require('../controllers/jobs.controller');

router.post('/create-job', createJob);
router.get('/get-all-jobs', getAllJobs);
router.get('/get-job-by-id/:id', getJobById);
router.put('/update-job/:id', updateJob);
router.delete('/:id', deleteJob);

// const jobsController = require('../controllers/jobs.controller');

// router.post('/', jobsController.createJob);
// router.get('/', jobsController.getAllJobs);
// router.get('/:id', jobsController.getJobById);
// router.put('/:id', jobsController.updateJob);
// router.delete('/:id', jobsController.deleteJob);

module.exports = router;