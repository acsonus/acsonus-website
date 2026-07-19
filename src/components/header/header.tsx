import MenuIcon from '@mui/icons-material/Menu';
import AppBar from '@mui/material/AppBar';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import IconButton from '@mui/material/IconButton';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Toolbar from '@mui/material/Toolbar';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import PersonIcon from '@mui/icons-material/Person';
import SettingsIcon from '@mui/icons-material/Settings';
import LogoutIcon from '@mui/icons-material/Logout';
import * as React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import FlagLanguageSwitcher from '../FlagLanguageSwitcher/FlagLanguageSwitcher';
//Deleted CV since it is not a main topic of the site. Will consider lateer about Licenses

const pages = [
  { titleKey: 'header.licenses', component: 'Licenses', secure: false },
  { titleKey: 'header.about', component: 'About', secure: false },
  { titleKey: 'header.tradeAdvisor', component: 'TradeAdvisor', secure: true }];
const settingsKeys = ['header.profile', 'header.settings', 'header.logout'];

function Header() {
  const { t } = useTranslation();
  const [anchorElNav, setAnchorElNav] = React.useState<null | HTMLElement>(null);
  const [anchorElUser, setAnchorElUser] = React.useState<null | HTMLElement>(null);
  const navigate = useNavigate();

  const handleOpenUserMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };

  const display = (secure) => {
    return (((localStorage.getItem('loggedIn') && localStorage.getItem('loggedIn') === 'true') && secure) || (!secure));
  }


  return (
    <AppBar position="static" style={{ background: 'transparent', boxShadow: 'inherit' }}>
      <Container maxWidth="xl">
        <Toolbar disableGutters>
          <Typography
            variant="h6"
            noWrap
            component="a"
            href="#app-bar-with-responsive-menu"
            sx={{
              mr: 2,
              display: { xs: 'none', md: 'flex' },
              fontFamily: 'monospace',
              fontWeight: 700,
              letterSpacing: '.3rem',
              color: 'inherit',
              textDecoration: 'none',
            }}
          >
          </Typography>

          <Box sx={{ display: { xs: 'flex', md: 'none' }, justifyContent: 'flex-start' }}>

            <IconButton
              size="large"
              aria-label="account of current user"
              aria-controls="menu-appbar"
              aria-haspopup="true"
              onClick={(event) => setAnchorElNav(event.currentTarget)}
              color="inherit"
              sx={{
                transition: 'background 0.2s',
                '&:hover': {
                  background: 'rgba(255,255,255,0.08)',
                },
              }}
            >
              <MenuIcon />
            </IconButton>
            <Menu
              id="menu-appbar"
              anchorEl={anchorElNav}
              anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'left',
              }}
              keepMounted
              transformOrigin={{
                vertical: 'top',
                horizontal: 'left',
              }}
              open={Boolean(anchorElNav)}
              onClose={handleCloseNavMenu}
              sx={{ display: { xs: 'block', md: 'none' } }}
            >
              {pages.map((page) => display(page.secure) && (
                <MenuItem

                  key={page.component}
                  onClick={() => {
                    navigate(`/${page.component.toLowerCase()}`);
                    handleCloseNavMenu();
                  }}
                  sx={{
                    transition: 'background 0.2s',
                    '&:hover': {
                      background: 'rgba(255,255,255,0.08)',
                    },
                  }}

                >
                  <Typography sx={{ textAlign: 'center' }} >{t(page.titleKey)}</Typography>
                </MenuItem>
              ))}
            </Menu>
          </Box>
          <Typography
            variant="h5"
            noWrap
            component="a"
            href="#app-bar-with-responsive-menu"
            sx={{
              mr: 2,
              display: { xs: 'flex', md: 'none' },
              flexGrow: 1,
              fontFamily: 'monospace',
              fontWeight: 700,
              letterSpacing: '.3rem',
              color: 'inherit',
              textDecoration: 'none',
            }}
          >
          </Typography>
          <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' } }}>
            {pages.map((page) => display(page.secure) && (
              <Button
                key={page.component}
                onClick={() => {
                  navigate(`/${page.component.toLowerCase()}`);
                  handleCloseNavMenu();
                }}
                sx={{
                  my: 2,
                  color: 'white',
                  display: 'block',
                  transition: 'background 0.2s',
                  '&:hover': {
                    background: 'rgba(255,255,255,0.08)',
                  },
                }}
              >
                {t(page.titleKey)}
              </Button>
            ))}
          </Box>

          {!localStorage.getItem('loggedIn') || localStorage.getItem('loggedIn') === 'false' ? (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <FlagLanguageSwitcher />
              <Button
                key="sign-in"
                onClick={() => {
                  navigate(`/login`);
                  handleCloseNavMenu();
                }}
                sx={{
                  my: 2,
                  color: 'white',
                  display: 'block',
                  transition: 'background 0.2s',
                  '&:hover': {
                    background: 'rgba(255,255,255,0.08)',
                  },
                }}
              >

                {t('header.signIn')}
              </Button>
            </Box>
          ) : (
            <Box sx={{ flexGrow: 0, display: 'flex', alignItems: 'center', gap: { xs: 1, sm: 2 } }}>
              <FlagLanguageSwitcher />
              <Tooltip title="User Menu">
                <IconButton
                  onClick={handleOpenUserMenu}
                  sx={{
                    p: 0,
                    transition: 'all 0.2s',
                    '&:hover': {
                      transform: 'scale(1.05)',
                    },
                  }}
                >
                  <Avatar 
                    alt={localStorage.getItem('userName') || 'User'} 
                    sx={{ 
                      bgcolor: '#007BFF',
                      width: { xs: 32, sm: 36, md: 40 },
                      height: { xs: 32, sm: 36, md: 40 },
                      fontSize: { xs: '0.9rem', sm: '1rem', md: '1.1rem' },
                      fontWeight: 600,
                      border: '2px solid rgba(255,255,255,0.3)',
                      cursor: 'pointer'
                    }}
                  >
                    {(localStorage.getItem('userName') || 'U').charAt(0).toUpperCase()}
                  </Avatar>
                </IconButton>
              </Tooltip>
              <Menu
                sx={{ 
                  mt: { xs: '45px', sm: '50px' },
                  '& .MuiPaper-root': {
                    minWidth: { xs: '90vw', sm: '280px', md: '320px' },
                    maxWidth: { xs: '95vw', sm: '400px' },
                    maxHeight: { xs: 'calc(100vh - 100px)', sm: 'calc(100vh - 120px)' },
                    borderRadius: { xs: '8px', sm: '12px' },
                    boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
                    mx: { xs: 1, sm: 0 },
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column'
                  },
                  '& .MuiList-root': {
                    overflowY: 'auto',
                    maxHeight: { xs: 'calc(100vh - 100px)', sm: 'calc(100vh - 120px)' },
                    py: 0
                  }
                }}
                id="menu-appbar"
                anchorEl={anchorElUser}
                anchorOrigin={{
                  vertical: 'top',
                  horizontal: 'right',
                }}
                keepMounted
                transformOrigin={{
                  vertical: 'top',
                  horizontal: 'right',
                }}
                open={Boolean(anchorElUser)}
                onClose={handleCloseUserMenu}
                slotProps={{
                  paper: {
                    style: {
                      maxHeight: 'calc(100vh - 100px)',
                      overflow: 'auto'
                    }
                  }
                }}
              >
                {/* User Info Header */}
                <Box sx={{ 
                  px: { xs: 1.5, sm: 2 }, 
                  py: { xs: 1.25, sm: 1.5 }, 
                  borderBottom: '1px solid rgba(0,0,0,0.08)',
                  bgcolor: 'rgba(0, 123, 255, 0.05)'
                }}>
                  <Typography 
                    variant="subtitle2" 
                    fontWeight={600} 
                    color="primary"
                    sx={{ 
                      fontSize: { xs: '0.875rem', sm: '0.95rem' },
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap'
                    }}
                  >
                    {localStorage.getItem('userName') || 'User'}
                  </Typography>
                  <Typography 
                    variant="caption" 
                    color="text.secondary"
                    sx={{
                      fontSize: { xs: '0.7rem', sm: '0.75rem' },
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                      display: 'block'
                    }}
                  >
                    {localStorage.getItem('userEmail') || ''}
                  </Typography>
                </Box>
                
                {/* Menu Items */}
                {settingsKeys.map((settingKey) => {
                  const setting = settingKey.split('.')[1];
                  const isLogout = setting.toLowerCase() === 'logout';
                  const isProfile = setting.toLowerCase() === 'profile';
                  
                  return (
                    <MenuItem
                      key={settingKey}
                      onClick={() => {
                        handleCloseUserMenu();
                        if (!isLogout) {
                          navigate(`/${setting.toLowerCase()}`);
                        } else {
                          console.log("User logged out");
                          localStorage.setItem('loggedIn', 'false');
                          localStorage.removeItem('userId');
                          localStorage.removeItem('userName');
                          localStorage.removeItem('userEmail');
                          navigate('/login');
                        }
                      }}
                      sx={{
                        py: { xs: 1.25, sm: 1.5 },
                        px: { xs: 1.5, sm: 2 },
                        transition: 'all 0.2s',
                        display: 'flex',
                        gap: { xs: 1.25, sm: 1.5 },
                        alignItems: 'center',
                        minHeight: { xs: '48px', sm: '48px' },
                        '&:hover': {
                          background: isLogout ? 'rgba(255, 0, 0, 0.08)' : 'rgba(0, 123, 255, 0.08)',
                          pl: { xs: 2, sm: 3 },
                        },
                      }}
                    >
                      {isProfile && <PersonIcon fontSize="small" sx={{ fontSize: { xs: '1.1rem', sm: '1.25rem' } }} />}
                      {!isProfile && !isLogout && <SettingsIcon fontSize="small" sx={{ fontSize: { xs: '1.1rem', sm: '1.25rem' } }} />}
                      {isLogout && <LogoutIcon fontSize="small" sx={{ fontSize: { xs: '1.1rem', sm: '1.25rem' } }} />}
                      <Typography sx={{ fontSize: { xs: '0.875rem', sm: '0.95rem' } }}>
                        {t(settingKey)}
                      </Typography>
                    </MenuItem>
                  );
                })}
              </Menu>
            </Box>
          )}
        </Toolbar>
      </Container>
    </AppBar>
  );
}

export default Header;