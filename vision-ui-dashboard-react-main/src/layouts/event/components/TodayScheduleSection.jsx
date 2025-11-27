/*!
=========================================================
* Vision UI Free React - v1.0.0
=========================================================
*/

import Card from "@mui/material/Card";

// Vision UI Dashboard React components
import VuiBox from "components/VuiBox";
import VuiTypography from "components/VuiTypography";

function TodayScheduleSection() {
  const timeSlots = ['7 AM', '8 AM', '9 AM', '10 AM', '11 AM', '12 PM', '1 PM', '2 PM', '3 PM', '4 PM', '5 PM'];

  const scheduleItems = [
    {
      id: 'ux-research',
      title: 'UX Research',
      subtitle: 'A/B Testing',
      variant: 'error',
      top: '24px',
      height: '96px',
      left: '0%',
      width: '70%',
    },
    {
      id: 'ui-design-beginner',
      title: 'UI Design Beginner',
      subtitle: 'Wireframe',
      variant: 'success',
      top: '168px',
      height: '96px',
      left: '15%',
      width: '75%',
    },
    {
      id: 'fullstack',
      title: 'Fullstack Developer',
      subtitle: 'FormRequest',
      variant: 'warning',
      top: '408px',
      height: '96px',
      left: '0%',
      width: '70%',
    },
  ];

  const avatarSet = [
    'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=64&h=64&fit=crop',
    'https://images.unsplash.com/photo-1544723795-3fb6469f5b39?w=64&h=64&fit=crop',
    'https://images.unsplash.com/photo-1544723795-43253727c481?w=64&h=64&fit=crop',
    'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=64&h=64&fit=crop',
  ];

  const getBorderColor = (variant) => {
    const colors = {
      error: '#e31a1a',
      success: '#01b574',
      warning: '#ffb547',
    };
    return colors[variant] || colors.error;
  };

  return (
    <Card>
      <VuiBox p={3}>
        <VuiTypography variant="h6" color="white" fontWeight="bold" mb={2}>
          Today Schedule
        </VuiTypography>
        <VuiBox sx={{ overflowX: "auto" }}>
          <VuiBox
            sx={{
              position: 'relative',
              display: 'flex',
              gap: 3,
              minHeight: '480px',
              overflow: 'visible',
            }}
          >
            {/* Time Labels */}
            <VuiBox
              sx={{
                display: 'flex',
                flexDirection: 'column',
                gap: 6,
                minWidth: '50px',
                paddingTop: '12px',
              }}
            >
              {timeSlots.map((slot) => (
                <VuiBox
                  key={slot}
                  sx={{
                    height: '24px',
                    display: 'flex',
                    alignItems: 'center',
                    position: 'relative',
                  }}
                >
                  <VuiTypography variant="caption" color="text" fontSize="12px">
                    {slot}
                  </VuiTypography>
                  <VuiBox
                    sx={{
                      content: '""',
                      position: 'absolute',
                      left: 'calc(100% + 24px)',
                      top: '50%',
                      height: 0,
                      borderTop: '1px dashed rgba(226, 232, 240, 0.3)',
                      transform: 'translateY(-50%)',
                      pointerEvents: 'none',
                      zIndex: 0,
                    }}
                    className="schedule-dashed-line"
                  />
                </VuiBox>
              ))}
            </VuiBox>

            {/* Schedule Items */}
            <VuiBox
              sx={{
                position: 'relative',
                flex: 1,
                minHeight: '480px',
                zIndex: 2,
              }}
            >
              {scheduleItems.map((item) => (
                <Card
                  key={item.id}
                  sx={{
                    position: 'absolute',
                    top: item.top,
                    left: item.left,
                    width: item.width,
                    height: item.height,
                    borderLeft: `8px solid ${getBorderColor(item.variant)}`,
                    p: 2,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 1.5,
                  }}
                >
                  <VuiBox display="flex" justifyContent="space-between" alignItems="center">
                    <VuiTypography variant="button" color="white" fontWeight="bold">
                      {item.title}
                    </VuiTypography>
                    <VuiTypography variant="button" color="text" sx={{ cursor: 'pointer', fontSize: '20px' }}>
                      ⋯
                    </VuiTypography>
                  </VuiBox>
                  <VuiTypography variant="caption" color="text" fontSize="12px">
                    {item.subtitle}
                  </VuiTypography>
                  <VuiBox display="flex" sx={{ gap: 0 }}>
                    {avatarSet.map((avatar, index) => (
                      <VuiBox
                        key={index}
                        component="img"
                        src={avatar}
                        alt="Participant"
                        sx={{
                          width: '28px',
                          height: '28px',
                          borderRadius: '50%',
                          border: '2px solid rgba(6, 11, 40, 0.74)',
                          objectFit: 'cover',
                          marginLeft: index > 0 ? '-8px' : 0,
                        }}
                      />
                    ))}
                  </VuiBox>
                </Card>
              ))}
            </VuiBox>
          </VuiBox>
        </VuiBox>
      </VuiBox>
    </Card>
  );
}

export default TodayScheduleSection;
