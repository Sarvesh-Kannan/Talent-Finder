import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Container,
  Grid,
  Paper,
  Typography,
  Box,
  Chip,
  Button,
  Divider,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Avatar,
  Card,
  CardContent,
  CircularProgress,
  Rating,
} from '@mui/material';
import {
  Email as EmailIcon,
  Phone as PhoneIcon,
  LocationOn as LocationIcon,
  Work as WorkIcon,
  School as SchoolIcon,
  AttachMoney as MoneyIcon,
  Star as StarIcon,
  ArrowBack as ArrowBackIcon,
} from '@mui/icons-material';
import { getCandidateByEmail } from '../services/api';

const CandidateDetail = () => {
  const { email } = useParams();
  const navigate = useNavigate();
  const [candidate, setCandidate] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCandidate = async () => {
      try {
        setLoading(true);
        const data = await getCandidateByEmail(email);
        setCandidate(data);
      } catch (err) {
        console.error('Error fetching candidate details:', err);
        setError('Failed to load candidate details. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    if (email) {
      fetchCandidate();
    }
  }, [email]);

  const handleBack = () => {
    navigate(-1);
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error || !candidate) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4 }}>
        <Paper sx={{ p: 3, textAlign: 'center' }}>
          <Typography color="error">{error || 'Candidate not found'}</Typography>
          <Button variant="contained" onClick={handleBack} sx={{ mt: 2 }}>
            Go Back
          </Button>
        </Paper>
      </Container>
    );
  }

  const {
    name,
    phone,
    location,
    submitted_at,
    work_availability,
    annual_salary_expectation,
    work_experiences,
    education,
    skills,
    score,
    scoreDetails,
  } = candidate;

  // Format date
  const formatDate = (dateString) => {
    if (!dateString) return 'Not specified';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Button
        startIcon={<ArrowBackIcon />}
        onClick={handleBack}
        sx={{ mb: 2 }}
      >
        Back to List
      </Button>

      {/* Header */}
      <Paper sx={{ p: 3, mb: 3 }}>
        <Grid container spacing={3}>
          <Grid item xs={12} md={8}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
              <Avatar
                sx={{
                  width: 80,
                  height: 80,
                  bgcolor: 'primary.main',
                  fontSize: '2rem',
                  mr: 2,
                }}
              >
                {name ? name.charAt(0) : 'C'}
              </Avatar>
              <Box>
                <Typography variant="h4" component="h1">
                  {name || 'Unnamed Candidate'}
                </Typography>
                <Typography variant="subtitle1" color="text.secondary">
                  Applied on {formatDate(submitted_at)}
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', mt: 1 }}>
                  {work_availability?.map((type) => (
                    <Chip
                      key={type}
                      label={type}
                      size="small"
                      color="primary"
                      variant="outlined"
                      sx={{ mr: 1 }}
                    />
                  ))}
                </Box>
              </Box>
            </Box>
          </Grid>
          <Grid item xs={12} md={4}>
            <Card sx={{ height: '100%', bgcolor: 'primary.light', color: 'white' }}>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Candidate Score
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Typography variant="h3" component="div" sx={{ fontWeight: 'bold', mr: 2 }}>
                    {score}
                  </Typography>
                  <Rating
                    value={score / 20}
                    readOnly
                    precision={0.5}
                    icon={<StarIcon fontSize="inherit" />}
                  />
                </Box>
                <Typography variant="body2" sx={{ mt: 1 }}>
                  {score >= 80
                    ? 'Excellent match for your requirements'
                    : score >= 60
                    ? 'Good match for your requirements'
                    : 'Average match for your requirements'}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Paper>

      <Grid container spacing={3}>
        {/* Contact Information */}
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, height: '100%' }}>
            <Typography variant="h6" gutterBottom>
              Contact Information
            </Typography>
            <Divider sx={{ mb: 2 }} />
            <List>
              <ListItem>
                <ListItemIcon>
                  <EmailIcon />
                </ListItemIcon>
                <ListItemText primary="Email" secondary={email} />
              </ListItem>
              <ListItem>
                <ListItemIcon>
                  <PhoneIcon />
                </ListItemIcon>
                <ListItemText primary="Phone" secondary={phone || 'Not provided'} />
              </ListItem>
              <ListItem>
                <ListItemIcon>
                  <LocationIcon />
                </ListItemIcon>
                <ListItemText primary="Location" secondary={location || 'Not specified'} />
              </ListItem>
              <ListItem>
                <ListItemIcon>
                  <MoneyIcon />
                </ListItemIcon>
                <ListItemText
                  primary="Salary Expectation"
                  secondary={annual_salary_expectation?.['full-time'] || 'Not specified'}
                />
              </ListItem>
            </List>
          </Paper>
        </Grid>

        {/* Work Experience */}
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 3, height: '100%' }}>
            <Typography variant="h6" gutterBottom>
              Work Experience
            </Typography>
            <Divider sx={{ mb: 2 }} />
            {work_experiences && work_experiences.length > 0 ? (
              <List>
                {work_experiences.map((exp, index) => (
                  <ListItem key={index} alignItems="flex-start" divider={index < work_experiences.length - 1}>
                    <ListItemIcon sx={{ mt: 0 }}>
                      <WorkIcon />
                    </ListItemIcon>
                    <ListItemText
                      primary={
                        <Typography variant="subtitle1" component="span" fontWeight="bold">
                          {exp.roleName}
                        </Typography>
                      }
                      secondary={
                        <Box component="span" sx={{ display: 'block' }}>
                          <Typography variant="body2" component="span" color="text.primary">
                            {exp.company}
                          </Typography>
                        </Box>
                      }
                    />
                  </ListItem>
                ))}
              </List>
            ) : (
              <Typography variant="body1">No work experience listed</Typography>
            )}
          </Paper>
        </Grid>

        {/* Education */}
        <Grid item xs={12}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Education
            </Typography>
            <Divider sx={{ mb: 2 }} />
            {education?.degrees && education.degrees.length > 0 ? (
              <List>
                {education.degrees.map((degree, index) => (
                  <ListItem key={index} alignItems="flex-start" divider={index < education.degrees.length - 1}>
                    <ListItemIcon sx={{ mt: 0 }}>
                      <SchoolIcon />
                    </ListItemIcon>
                    <ListItemText
                      primary={
                        <Typography variant="subtitle1" component="span" fontWeight="bold">
                          {degree.degree || 'Degree not specified'} in {degree.subject || 'Subject not specified'}
                        </Typography>
                      }
                      secondary={
                        <Box component="span" sx={{ display: 'block' }}>
                          <Typography variant="body2" component="span" color="text.primary">
                            {degree.originalSchool || degree.school || 'School not specified'}
                          </Typography>
                          <Typography variant="body2" component="div">
                            {degree.startDate && degree.endDate
                              ? `${degree.startDate} - ${degree.endDate}`
                              : degree.endDate
                              ? `Graduated: ${degree.endDate}`
                              : 'Dates not specified'}
                          </Typography>
                          <Typography variant="body2" component="div">
                            {degree.gpa || 'GPA not specified'}
                          </Typography>
                          {degree.isTop50 && (
                            <Chip
                              label="Top 50 Institution"
                              size="small"
                              color="primary"
                              sx={{ mt: 0.5 }}
                            />
                          )}
                          {degree.isTop25 && (
                            <Chip
                              label="Top 25 Institution"
                              size="small"
                              color="secondary"
                              sx={{ mt: 0.5, ml: 0.5 }}
                            />
                          )}
                        </Box>
                      }
                    />
                  </ListItem>
                ))}
              </List>
            ) : (
              <Typography variant="body1">No education details listed</Typography>
            )}
          </Paper>
        </Grid>

        {/* Skills */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3, height: '100%' }}>
            <Typography variant="h6" gutterBottom>
              Skills
            </Typography>
            <Divider sx={{ mb: 2 }} />
            {skills && skills.length > 0 ? (
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                {skills.map((skill, index) => (
                  <Chip
                    key={index}
                    label={skill}
                    color="primary"
                    variant="outlined"
                  />
                ))}
              </Box>
            ) : (
              <Typography variant="body1">No skills listed</Typography>
            )}
          </Paper>
        </Grid>

        {/* Score Details */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3, height: '100%' }}>
            <Typography variant="h6" gutterBottom>
              Evaluation Details
            </Typography>
            <Divider sx={{ mb: 2 }} />
            <List dense>
              <ListItem>
                <ListItemText
                  primary="Education Level"
                  secondary={scoreDetails?.education || 'Not specified'}
                />
              </ListItem>
              <ListItem>
                <ListItemText
                  primary="Work Experience"
                  secondary={`${scoreDetails?.experienceCount || 0} roles`}
                />
              </ListItem>
              <ListItem>
                <ListItemText
                  primary="Relevant Experience"
                  secondary={scoreDetails?.hasRelevantExperience ? 'Yes' : 'No'}
                />
              </ListItem>
              <ListItem>
                <ListItemText
                  primary="Relevant Skills"
                  secondary={`${scoreDetails?.relevantSkillsCount || 0} skills matched`}
                />
              </ListItem>
              <ListItem>
                <ListItemText
                  primary="Top School"
                  secondary={scoreDetails?.topSchool ? 'Yes' : 'No'}
                />
              </ListItem>
            </List>
          </Paper>
        </Grid>
      </Grid>

      {/* Action Buttons */}
      <Box sx={{ mt: 4, display: 'flex', justifyContent: 'center', gap: 2 }}>
        <Button variant="contained" color="primary" size="large">
          Shortlist Candidate
        </Button>
        <Button variant="outlined" color="secondary" size="large">
          Schedule Interview
        </Button>
      </Box>
    </Container>
  );
};

export default CandidateDetail; 