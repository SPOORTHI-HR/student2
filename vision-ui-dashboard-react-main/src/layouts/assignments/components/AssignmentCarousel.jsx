import React, { useState, useCallback, useEffect } from 'react';
import { Box, Card, IconButton } from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import { IoChevronUp, IoChevronDown } from 'react-icons/io5';

const AssignmentCarousel = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [direction, setDirection] = useState(1); // 1 for down, -1 for up

    const slides = [
        {
            id: 1,
            title: 'Mathematics Assignment',
            description: 'Complete chapters 5-7 exercises and solve all practice problems',
            dueDate: 'Due: Tomorrow',
            subject: 'Mathematics',
            color: '#ef4444',
            bgGradient: 'linear-gradient(135deg, #fee2e2 0%, #fecaca 100%)', // Light Red
            textColor: '#7f1d1d',
            descColor: '#991b1b'
        },
        {
            id: 2,
            title: 'Science Project',
            description: 'Create a solar system presentation with detailed planet information',
            dueDate: 'Due: 3 days',
            subject: 'Science',
            color: '#8b5cf6',
            bgGradient: 'linear-gradient(135deg, #ede9fe 0%, #ddd6fe 100%)', // Light Purple
            textColor: '#4c1d95',
            descColor: '#5b21b6'
        },
        {
            id: 3,
            title: 'English Essay',
            description: 'Write a 500-word essay about climate change and its effects',
            dueDate: 'Due: 5 days',
            subject: 'English',
            color: '#3b82f6',
            bgGradient: 'linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%)', // Light Blue
            textColor: '#1e3a8a',
            descColor: '#1e40af'
        },
        {
            id: 4,
            title: 'History Report',
            description: 'Research and present about World War II major events',
            dueDate: 'Due: 1 week',
            subject: 'History',
            color: '#f59e0b',
            bgGradient: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)', // Light Orange
            textColor: '#78350f',
            descColor: '#92400e'
        },
        {
            id: 5,
            title: 'Computer Science',
            description: 'Implement a binary search tree in Python',
            dueDate: 'Due: 2 weeks',
            subject: 'CS',
            color: '#10b981',
            bgGradient: 'linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%)', // Light Green
            textColor: '#064e3b',
            descColor: '#065f46'
        },
        {
            id: 6,
            title: 'Art Project',
            description: 'Create a digital painting using perspective techniques',
            dueDate: 'Due: 3 weeks',
            subject: 'Art',
            color: '#ec4899',
            bgGradient: 'linear-gradient(135deg, #fce7f3 0%, #fbcfe8 100%)', // Light Pink
            textColor: '#831843',
            descColor: '#9d174d'
        },
    ];

    const itemsPerPage = 2;
    const totalPages = Math.ceil(slides.length / itemsPerPage);

    const scrollPrev = useCallback(() => {
        setDirection(-1);
        setCurrentIndex((prev) => (prev === 0 ? totalPages - 1 : prev - 1));
    }, [totalPages]);

    const scrollNext = useCallback(() => {
        setDirection(1);
        setCurrentIndex((prev) => (prev === totalPages - 1 ? 0 : prev + 1));
    }, [totalPages]);

    const canScrollPrev = true;
    const canScrollNext = true;

    // Keyboard navigation
    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.key === 'ArrowUp') {
                event.preventDefault();
                scrollPrev();
            } else if (event.key === 'ArrowDown') {
                event.preventDefault();
                scrollNext();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [scrollPrev, scrollNext]);

    const variants = {
        enter: (direction) => ({
            y: direction > 0 ? '100%' : '-100%',
            opacity: 0,
        }),
        center: {
            y: 0,
            opacity: 1,
        },
        exit: (direction) => ({
            y: direction > 0 ? '-100%' : '100%',
            opacity: 0,
        }),
    };

    const currentItems = slides.slice(currentIndex * itemsPerPage, (currentIndex + 1) * itemsPerPage);

    return (
        <Card
            sx={{
                background: 'linear-gradient(127.09deg, rgba(6, 11, 40, 0.94) 19.41%, rgba(10, 14, 35, 0.49) 76.65%)',
                backdropFilter: 'blur(20px)',
                borderRadius: '20px',
                padding: { xs: '16px', md: '24px' },
                height: '100%',
                minHeight: { xs: '400px', md: '500px' },
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
            }}
        >
            {/* Header */}
            <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Box
                    component="h3"
                    sx={{
                        margin: 0,
                        fontSize: '18px',
                        fontWeight: '600',
                        fontFamily: 'Poppins, sans-serif',
                        color: '#fff',
                    }}
                >
                    Upcoming Assignments
                </Box>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                    <IconButton
                        onClick={scrollPrev}
                        sx={{
                            backgroundColor: 'rgba(255, 255, 255, 0.1)',
                            color: '#fff',
                            width: '32px',
                            height: '32px',
                            '&:hover': {
                                backgroundColor: 'rgba(255, 255, 255, 0.2)',
                            },
                        }}
                    >
                        <IoChevronUp size={18} />
                    </IconButton>
                    <IconButton
                        onClick={scrollNext}
                        sx={{
                            backgroundColor: 'rgba(255, 255, 255, 0.1)',
                            color: '#fff',
                            width: '32px',
                            height: '32px',
                            '&:hover': {
                                backgroundColor: 'rgba(255, 255, 255, 0.2)',
                            },
                        }}
                    >
                        <IoChevronDown size={18} />
                    </IconButton>
                </Box>
            </Box>

            {/* Carousel Container */}
            <Box
                sx={{
                    position: 'relative',
                    overflow: 'hidden',
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                }}
            >
                <AnimatePresence initial={false} custom={direction} mode="wait">
                    <motion.div
                        key={currentIndex}
                        custom={direction}
                        variants={variants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{
                            y: { type: 'spring', stiffness: 300, damping: 30 },
                            opacity: { duration: 0.2 },
                        }}
                        style={{
                            position: 'absolute',
                            width: '100%',
                            height: '100%',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '16px',
                        }}
                    >
                        {currentItems.map((item) => (
                            <Card
                                key={item.id}
                                sx={{
                                    background: item.bgGradient,
                                    borderRadius: '16px',
                                    padding: '20px',
                                    position: 'relative',
                                    overflow: 'hidden',
                                    flex: 1,
                                    display: 'flex',
                                    flexDirection: 'column',
                                    justifyContent: 'space-between',
                                    border: 'none',
                                }}
                            >
                                {/* Subject Badge */}
                                <Box
                                    sx={{
                                        position: 'absolute',
                                        top: '16px',
                                        right: '16px',
                                        backgroundColor: '#fff',
                                        color: item.color,
                                        padding: '4px 12px',
                                        borderRadius: '12px',
                                        fontSize: '11px',
                                        fontWeight: '600',
                                        fontFamily: 'Poppins, sans-serif',
                                        boxShadow: '0 2px 5px rgba(0,0,0,0.05)'
                                    }}
                                >
                                    {item.subject}
                                </Box>

                                {/* Content */}
                                <Box>
                                    <Box
                                        component="h4"
                                        sx={{
                                            margin: 0,
                                            marginBottom: '8px',
                                            fontSize: '18px',
                                            fontWeight: '700',
                                            fontFamily: 'Poppins, sans-serif',
                                            color: item.textColor, // Dark text for light background
                                            pr: 8,
                                        }}
                                    >
                                        {item.title}
                                    </Box>
                                    <Box
                                        component="p"
                                        sx={{
                                            margin: 0,
                                            fontSize: '13px',
                                            fontWeight: '400',
                                            fontFamily: 'Poppins, sans-serif',
                                            color: item.descColor, // Dark text for light background
                                            lineHeight: '1.5',
                                        }}
                                    >
                                        {item.description}
                                    </Box>
                                </Box>

                                {/* Footer */}
                                <Box
                                    sx={{
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                        mt: 2,
                                    }}
                                >
                                    <Box
                                        component="span"
                                        sx={{
                                            fontSize: '12px',
                                            fontWeight: '600',
                                            fontFamily: 'Poppins, sans-serif',
                                            color: item.textColor,
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '6px',
                                        }}
                                    >
                                        <Box
                                            sx={{
                                                width: '6px',
                                                height: '6px',
                                                borderRadius: '50%',
                                                backgroundColor: item.color,
                                            }}
                                        />
                                        {item.dueDate}
                                    </Box>
                                </Box>
                            </Card>
                        ))}
                    </motion.div>
                </AnimatePresence>
            </Box>
        </Card>
    );
};

export default AssignmentCarousel;
