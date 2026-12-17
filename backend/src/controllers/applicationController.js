import Application from '../models/Application.js';

export const createApplication = async (req, res) => {
    try {
        const { company, position, status, location, salary, jobUrl, notes } = req.body || {};

        if (!company || !position) {
            return res.status(400).json({ message: 'Company and position are required' })
        }

        const application = await Application.create({
            user: req.user._id,
            company,
            position,
            status,
            location,
            salary,
            jobUrl,
            notes,
        });

        return res.status(201).json(application)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

export const getApplications = async (req, res) => {
    try {
        const { status, search } = req.query;
        const query = { user: req.user._id };
        if (status && status !== 'All') {
            query.status = status;
        }
        if (search) {
            query.$or = [
                { company: { $regex: search, $options: 'i' } },
                { position: { $regex: search, $options: 'i' } }
            ]
        }
        const applications = await Application.find(query).sort({ createdAt: -1 });

        return res.status(200).json(applications);
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

export const updateApplication = async (req, res) => {
    try {
        const application = await Application.findById(req.params.id);
        if (!application) {
            return res.status(404).json({ message: "Application not found" });
        }

        if (application.user.toString() !== req.user._id.toString()) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        const updatedApplication = await Application.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        return res.status(200).json(updatedApplication);
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

export const deleteApplication = async (req, res) => {
    try {
        const application = await Application.findById(req.params.id)
        if (!application) {
            return res.status(404).json({ message: 'Application not found' });
        }
        if (application.user.toString() !== req.user._id.toString()) {
            return res.status(401).json({ message: 'Not authorized' });
        }
        await application.deleteOne();
        return res.status(200).json({ id: req.params.id, message: 'Application removed' })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}