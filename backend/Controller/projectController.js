const model = require('../model/projectModel');

function parseVisibility(value, fallback = true) {
  if (typeof value === 'boolean') return value;
  if (value === 'true') return true;
  if (value === 'false') return false;
  return fallback;
}

// POST API
const addProject = async (req, res) => {
  const { projectName, projectDisc, githubLink, demoLink, isVisible } = req.body;
  try {
    const data = await model.create({
      projectName,
      projectDisc,
      githubLink,
      demoLink,
      image: req.file ? req.file.path : null, //Cloudinary image URL
      isVisible: parseVisibility(isVisible, true),
    });
    res.status(200).send(data);
  } catch (err) {
    console.log(err);
    res.status(500).send("Error adding project");
  }
};

// GET API (public hides isVisible:false; dashboard passes ?includeHidden=true)
const getProject = async (req, res) => {
  try {
    const includeHidden = req.query.includeHidden === 'true';
    const filter = includeHidden ? {} : { isVisible: { $ne: false } };
    const projectData = await model.find(filter);
    res.status(200).send(projectData);
  } catch (err) {
    console.log(err);
    res.status(500).send("Error fetching projects");
  }
};

// DELETE API
const deleteProject = async (req, res) => {
  try {
    const deletedata = await model.deleteOne({ _id: req.params._id });
    res.status(200).send(deletedata);
  } catch (err) {
    console.log(err);
    res.status(500).send("Error deleting project");
  }
};

// UPDATE API
const updateProject = async (req, res) => {
  try {
    const updateFields = {
      projectName: req.body.projectName,
      projectDisc: req.body.projectDisc,
      githubLink: req.body.githubLink,
      demoLink: req.body.demoLink,
    };

    if (req.body.isVisible !== undefined) {
      updateFields.isVisible = parseVisibility(req.body.isVisible, true);
    }

    if (req.file) {
      updateFields.image = req.file.path; // Cloudinary image URL if new image uploaded
    }

    const updatedata = await model.findByIdAndUpdate(
      req.params._id,
      { $set: updateFields },
      { new: true }
    );

    res.status(200).send(updatedata);
  } catch (err) {
    console.log(err);
    res.status(500).send("Error updating project");
  }
};

// PATCH API - toggle project visibility (hide / visible)
const toggleProjectVisibility = async (req, res) => {
  try {
    const project = await model.findById(req.params._id);
    if (!project) {
      return res.status(404).send("Project not found");
    }

    const nextVisible =
      req.body && typeof req.body.isVisible === 'boolean'
        ? req.body.isVisible
        : project.isVisible === false;

    project.isVisible = nextVisible;
    const saved = await project.save();
    res.status(200).send(saved);
  } catch (err) {
    console.log(err);
    res.status(500).send("Error toggling project visibility");
  }
};

module.exports = {
  addProject,
  getProject,
  deleteProject,
  updateProject,
  toggleProjectVisibility,
};
