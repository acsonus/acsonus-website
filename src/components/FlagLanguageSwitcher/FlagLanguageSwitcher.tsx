import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import IconButton from '@mui/material/IconButton';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Box from '@mui/material/Box';
import Tooltip from '@mui/material/Tooltip';

interface Language {
  code: string;
  nameKey: string;
  flagCode: string;
}

const languages: Language[] = [
  { code: 'en', nameKey: 'languages.english', flagCode: 'us' },
  { code: 'es', nameKey: 'languages.spanish', flagCode: 'es' },
  { code: 'fr', nameKey: 'languages.french', flagCode: 'fr' },
  { code: 'ru', nameKey: 'languages.russian', flagCode: 'ru' },
  { code: 'el', nameKey: 'languages.greek', flagCode: 'gr' }
];

const FlagLanguageSwitcher: React.FC = () => {
  const { t, i18n } = useTranslation();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const currentLanguage = languages.find(lang => lang.code === i18n.language) || languages[0];

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
    handleClose();
  };

  return (
    <Box>
      <Tooltip title={t('header.changeLanguage') || 'Change Language'}>
        <IconButton
          onClick={handleClick}
          sx={{
            padding: '8px',
            transition: 'transform 0.2s',
            '&:hover': {
              transform: 'scale(1.1)',
            },
          }}
        >
          <span 
            className={`fi fi-${currentLanguage.flagCode}`}
            style={{
              fontSize: '28px',
              borderRadius: '4px',
              boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
            }}
          />
        </IconButton>
      </Tooltip>
      
      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        sx={{
          '& .MuiPaper-root': {
            minWidth: '80px',
            borderRadius: '8px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
            mt: 1,
          }
        }}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
      >
        {languages.map((lang) => (
          <MenuItem
            key={lang.code}
            onClick={() => changeLanguage(lang.code)}
            selected={lang.code === i18n.language}
            sx={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              py: 1.5,
              px: 3,
              transition: 'all 0.2s',
              '&:hover': {
                background: 'rgba(0, 123, 255, 0.08)',
                transform: 'scale(1.05)',
              },
              '&.Mui-selected': {
                background: 'rgba(0, 123, 255, 0.12)',
                '&:hover': {
                  background: 'rgba(0, 123, 255, 0.18)',
                },
              },
            }}
          >
            <span 
              className={`fi fi-${lang.flagCode}`}
              style={{
                fontSize: '32px',
                borderRadius: '4px',
                boxShadow: '0 2px 4px rgba(0,0,0,0.15)',
              }}
            />
          </MenuItem>
        ))}
      </Menu>
    </Box>
  );
};

export default FlagLanguageSwitcher;
