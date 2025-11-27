import React from 'react';
import { Box, Card, Table, TableBody, TableCell, TableContainer, TableRow, Typography, IconButton, Button } from '@mui/material';
import { IoEyeOutline, IoCloudDownloadOutline, IoTimeOutline, IoCheckmarkCircleOutline } from 'react-icons/io5';

const assignments = [
  { id: 1, name: 'Assignment 1: Mathematics Algebra', status: 'Pending', dueDate: '24 Nov 2023' },
  { id: 2, name: 'Assignment 2: Physics Thermodynamics', status: 'Submitted', dueDate: '20 Nov 2023' },
  { id: 3, name: 'Assignment 3: Chemistry Organic', status: 'Pending', dueDate: '25 Nov 2023' },
  { id: 4, name: 'Assignment 4: English Literature', status: 'Submitted', dueDate: '18 Nov 2023' },
  { id: 5, name: 'Assignment 5: Computer Science', status: 'Pending', dueDate: '26 Nov 2023' },
];

const AssignmentListCard = () => {
  return (
    <Card
      sx={{
        background: 'linear-gradient(127.09deg, rgba(6, 11, 40, 0.94) 19.41%, rgba(10, 14, 35, 0.49) 76.65%)',
        backdropFilter: 'blur(20px)',
        borderRadius: '20px',
        padding: { xs: '16px', md: '24px' },
        height: '100%',
        boxShadow: 'none',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <Box mb={3}>
        <Typography
          variant="h6"
          sx={{
            fontFamily: 'Poppins, sans-serif',
            color: '#FFFFFF !important',
            fontWeight: 'bold'
          }}
        >
          Assignment List
        </Typography>
      </Box>

      <TableContainer component={Box} sx={{ flex: 1, overflowY: 'auto', overflowX: 'auto', '&::-webkit-scrollbar': { display: 'none' }, background: 'transparent !important', boxShadow: 'none' }}>
        <Table sx={{ background: 'transparent !important', tableLayout: 'fixed', width: '100%', minWidth: '600px' }}>
          <TableBody sx={{ background: 'transparent !important' }}>
            {assignments.map((row) => (
              <TableRow key={row.id} sx={{ background: 'transparent !important' }}>
                {/* NO Column */}
                <TableCell sx={{ borderBottom: '1px solid rgba(255, 255, 255, 0.1)', pl: 2, py: 1.5, width: '50px', background: 'transparent !important', textAlign: 'left' }}>
                  <Box
                    sx={{
                      width: '30px',
                      height: '30px',
                      borderRadius: '50%',
                      background: '#0f1535',
                      border: '1px solid #0075FF',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#FFFFFF !important',
                      fontSize: '12px',
                      fontWeight: 'bold',
                      fontFamily: 'Poppins, sans-serif',
                    }}
                  >
                    {row.id}
                  </Box>
                </TableCell>

                {/* TASK Column */}
                <TableCell sx={{ borderBottom: '1px solid rgba(255, 255, 255, 0.1)', pl: 0, py: 1.5, width: 'auto', background: 'transparent !important', textAlign: 'left' }}>
                  <Typography
                    variant="button"
                    sx={{
                      fontFamily: 'Poppins, sans-serif',
                      fontSize: '14px',
                      textTransform: 'none',
                      color: '#FFFFFF !important',
                      fontWeight: 'medium'
                    }}
                  >
                    {row.name}
                  </Typography>
                </TableCell>

                {/* STATUS Column */}
                <TableCell sx={{ borderBottom: '1px solid rgba(255, 255, 255, 0.1)', pl: 0, py: 1.5, width: '130px', background: 'transparent !important', textAlign: 'left' }}>
                  <Box
                    sx={{
                      background: 'transparent',
                      border: `1px solid ${row.status === 'Submitted' ? '#01B574' : '#E31A1A'}`,
                      borderRadius: '12px',
                      padding: '4px 10px',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      width: '100px', // Fixed width for badge consistency
                      justifyContent: 'center'
                    }}
                  >
                    {row.status === 'Submitted' ? (
                      <IoCheckmarkCircleOutline size={14} color="#FFFFFF" />
                    ) : (
                      <IoTimeOutline size={14} color="#FFFFFF" />
                    )}
                    <Typography
                      variant="caption"
                      sx={{
                        fontFamily: 'Poppins, sans-serif',
                        color: '#FFFFFF !important',
                        fontWeight: 'bold'
                      }}
                    >
                      {row.status}
                    </Typography>
                  </Box>
                </TableCell>

                {/* ACTIONS Column */}
                <TableCell sx={{ borderBottom: '1px solid rgba(255, 255, 255, 0.1)', py: 1.5, width: '180px', textAlign: 'left', pl: 1, background: 'transparent !important' }}>
                  <Box display="flex" alignItems="center" justifyContent="flex-start">
                    {/* Slot 1: Button (Fixed Width) */}
                    <Box sx={{ width: '90px', display: 'flex', alignItems: 'center' }}>
                      {row.status === 'Pending' && (
                        <Button
                          variant="contained"
                          sx={{
                            padding: '4px 12px',
                            borderRadius: '6px',
                            fontSize: '12px',
                            textTransform: 'none',
                            backgroundColor: '#60a5fa',
                            color: '#FFFFFF !important',
                            boxShadow: '0 0 10px rgba(96, 165, 250, 0.5)',
                            '&:hover': {
                              backgroundColor: '#3b82f6',
                              boxShadow: '0 0 15px rgba(59, 130, 246, 0.6)',
                            },
                            fontFamily: 'Poppins, sans-serif',
                            minWidth: 'auto',
                            width: '80px', // Fixed button width
                          }}
                        >
                          Submit
                        </Button>
                      )}
                    </Box>

                    {/* Slot 2: Icons */}
                    <Box display="flex" gap={1}>
                      <IconButton
                        size="small"
                        sx={{
                          color: '#FFFFFF !important',
                          opacity: 0.8,
                          '&:hover': { opacity: 1, backgroundColor: 'rgba(255,255,255,0.1)' }
                        }}
                      >
                        <IoEyeOutline size={18} />
                      </IconButton>
                      <IconButton
                        size="small"
                        sx={{
                          color: '#FFFFFF !important',
                          opacity: 0.8,
                          '&:hover': { opacity: 1, backgroundColor: 'rgba(255,255,255,0.1)' }
                        }}
                      >
                        <IoCloudDownloadOutline size={18} />
                      </IconButton>
                    </Box>
                  </Box>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Card>
  );
};

export default AssignmentListCard;
