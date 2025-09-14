import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  Box,
  Grid,
  Paper,
  Card,
  CardContent,
  CardActions,
  Button,
  Avatar,
  Chip,
  Divider,
  CircularProgress,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
} from '@mui/material';
import {
  Work as WorkIcon,
  School as SchoolIcon,
  Star as StarIcon,
  LocationOn as LocationIcon,
  AttachMoney as MoneyIcon,
} from '@mui/icons-material';
import { getTopCandidates } from '../services/api';

const TopCandidates = () => {
  const navigate = useNavigate();
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTopCandidates = async () => {
      try {
        setLoading(true);
        const data = await getTopCandidates(10);
        setCandidates(data);
      } catch (err) {
        console.error('Error fetching top candidates:', err);
        setError('Failed to load top candidates. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchTopCandidates();
  }, []);

  const handleViewCandidate = (email) => {
    navigate(`/candidates/${email}`);
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4 }}>
        <Paper sx={{ p: 3, textAlign: 'center' }}>
          <Typography color="error">{error}</Typography>
          <Button variant="contained" onClick={() => window.location.reload()} sx={{ mt: 2 }}>
            Retry
          </Button>
        </Paper>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Top Candidates
      </Typography>
      <Typography variant="subtitle1" color="text.secondary" paragraph>
        These are the highest-scoring candidates in your talent pool. We recommend focusing your hiring efforts on these individuals.
      </Typography>

      {candidates.length === 0 ? (
        <Paper sx={{ p: 3, textAlign: 'center' }}>
          <Typography>No candidates found</Typography>
        </Paper>
      ) : (
        <Grid container spacing={3}>
          {candidates.map((candidate, index) => (
            <Grid item xs={12} md={6} lg={4} key={candidate.email}>
              <Card 
                sx={{ 
                  height: '100%', 
                  display: 'flex', 
                  flexDirection: 'column',
                  position: 'relative',
                  boxShadow: index < 3 ? 8 : 1,
                  border: index < 3 ? '2px solid #f50057' : 'none',
                }}
              >
                {index < 3 && (
                  <Box
                    sx={{
                      position: 'absolute',
                      top: -10,
                      right: -10,
                      bgcolor: 'secondary.main',
                      color: 'white',
                      borderRadius: '50%',
                      width: 40,
                      height: 40,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 'bold',
                      zIndex: 1,
                    }}
                  >
                    #{index + 1}
                  </Box>
                )}
                <CardContent sx={{ flexGrow: 1 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <Avatar
                      sx={{ width: 60, height: 60, mr: 2, bgcolor: 'primary.main' }}
                    >
                      {candidate.name ? candidate.name.charAt(0) : 'C'}
                    </Avatar>
                    <Box>
                      <Typography variant="h6" component="div">
                        {candidate.name || 'Unnamed Candidate'}
                      </Typography>
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <StarIcon color="warning" sx={{ mr: 0.5 }} />
                        <Typography variant="subtitle1" color="text.secondary">
                          Score: {candidate.score}
                        </Typography>
                      </Box>
                    </Box>
                  </Box>

                  <Divider sx={{ my: 1.5 }} />

                  <List dense>
                    {candidate.location && (
                      <ListItem>
                        <ListItemAvatar>
                          <Avatar sx={{ bgcolor: 'primary.light', width: 28, height: 28 }}>
                            <LocationIcon fontSize="small" />
                          </Avatar>
                        </ListItemAvatar>
                        <ListItemText primary="Location" secondary={candidate.location} />
                      </ListItem>
                    )}

                    <ListItem>
                      <ListItemAvatar>
                        <Avatar sx={{ bgcolor: 'primary.light', width: 28, height: 28 }}>
                          <SchoolIcon fontSize="small" />
                        </Avatar>
                      </ListItemAvatar>
                      <ListItemText 
                        primary="Education" 
                        secondary={candidate.education?.highest_level || 'Not specified'} 
                      />
                    </ListItem>

                    <ListItem>
                      <ListItemAvatar>
                        <Avatar sx={{ bgcolor: 'primary.light', width: 28, height: 28 }}>
                          <WorkIcon fontSize="small" />
                        </Avatar>
                      </ListItemAvatar>
                      <ListItemText 
                        primary="Experience" 
                        secondary={
                          candidate.work_experiences?.length > 0
                            ? `${candidate.work_experiences.length} roles`
                            : 'No experience'
                        } 
                      />
                    </ListItem>

                    <ListItem>
                      <ListItemAvatar>
                        <Avatar sx={{ bgcolor: 'primary.light', width: 28, height: 28 }}>
                          <MoneyIcon fontSize="small" />
                        </Avatar>
                      </ListItemAvatar>
                      <ListItemText 
                        primary="Salary Expectation" 
                        secondary={candidate.annual_salary_expectation?.['full-time'] || 'Not specified'} 
                      />
                    </ListItem>
                  </List>

                  {candidate.skills && candidate.skills.length > 0 && (
                    <>
                      <Typography variant="subtitle2" gutterBottom sx={{ mt: 1 }}>
                        Key Skills:
                      </Typography>
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                        {candidate.skills.slice(0, 4).map((skill, i) => (
                          <Chip key={i} label={skill} size="small" />
                        ))}
                        {candidate.skills.length > 4 && (
                          <Chip 
                            label={`+${candidate.skills.length - 4}`} 
                            size="small" 
                            variant="outlined" 
                          />
                        )}
                      </Box>
                    </>
                  )}
                </CardContent>
                <CardActions>
                  <Button 
                    size="small" 
                    fullWidth 
                    variant="contained"
                    onClick={() => handleViewCandidate(candidate.email)}
                  >
                    View Profile
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      <Box sx={{ mt: 4, display: 'flex', justifyContent: 'center' }}>
        <Button
          variant="outlined"
          size="large"
          onClick={() => navigate('/candidates')}
        >
          View All Candidates
        </Button>
      </Box>
    </Container>
  );
};

export default TopCandidates; 