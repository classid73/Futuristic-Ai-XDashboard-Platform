import React, { useState, useMemo } from 'react';
import {
  Box, Typography, TextField, Button, Avatar, Chip,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  IconButton, Tooltip, InputAdornment, MenuItem, Select,
  Dialog, DialogTitle, DialogContent, DialogActions,
  FormControl, InputLabel, Switch, FormControlLabel, Grid,
} from '@mui/material';
import {
  Search, Add, Edit, Delete, Block, CheckCircle,
  FilterList, Download, Refresh, MoreVert, PersonAdd,
  WorkspacePremium, Visibility,
} from '@mui/icons-material';
import { useTheme } from '@mui/material/styles';
import { motion, AnimatePresence } from 'framer-motion';
import GlassCard from '../components/common/GlassCard';
import GradientText from '../components/common/GradientText';
import { ADMIN_USERS_TABLE } from '../data/mockData';

const STATUS_COLORS: Record<string, string> = {
  active: '#00E5A0',
  suspended: '#FF4D6D',
  inactive: '#FFB830',
};

const ROLE_GRADIENTS: Record<string, string> = {
  super_admin: 'linear-gradient(135deg,#FFB830,#FF4D6D)',
  admin: 'linear-gradient(135deg,#6C63FF,#00D4FF)',
  user: 'linear-gradient(135deg,#00E5A0,#00D4FF)',
};

const UsersPage: React.FC = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [page, setPage] = useState(0);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [viewDialog, setViewDialog] = useState(false);
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [editMode, setEditMode] = useState(false);
  const rowsPerPage = 6;

  const [users, setUsers] = useState(ADMIN_USERS_TABLE);

  const filtered = useMemo(() => users.filter(u => {
    const matchSearch = u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      u.username.toLowerCase().includes(search.toLowerCase());
    const matchRole = roleFilter === 'all' || u.role === roleFilter;
    const matchStatus = statusFilter === 'all' || u.status === statusFilter;
    return matchSearch && matchRole && matchStatus;
  }), [users, search, roleFilter, statusFilter]);

  const paginated = filtered.slice(page * rowsPerPage, (page + 1) * rowsPerPage);

  const handleSuspend = (id: string) => {
    setUsers(prev => prev.map(u => u.id === id ? { ...u, status: u.status === 'suspended' ? 'active' : 'suspended', suspended: !u.suspended } : u));
  };

  const handleDelete = (id: string) => {
    setUsers(prev => prev.filter(u => u.id !== id));
  };

  const openView = (user: any, edit = false) => {
    setSelectedUser(user);
    setEditMode(edit);
    setViewDialog(true);
  };

  return (
    <Box>
      <Box sx={{ mb: 3 }}>
        <GradientText variant="h5" sx={{ fontWeight: 800, mb: 0.5 }}>User Management</GradientText>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          Manage all platform users, roles, and permissions
        </Typography>
      </Box>

      {/* Stats Row */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        {[
          { label: 'Total Users', value: users.length, color: '#6C63FF', icon: '👥' },
          { label: 'Active', value: users.filter(u => u.status === 'active').length, color: '#00E5A0', icon: '✅' },
          { label: 'Suspended', value: users.filter(u => u.suspended).length, color: '#FF4D6D', icon: '🚫' },
          { label: 'Admins', value: users.filter(u => u.role === 'admin').length, color: '#FFB830', icon: '⚡' },
        ].map((stat) => (
          <Grid size={{ xs: 6, md: 3 }} key={stat.label}>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <GlassCard sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 2 }} hover={false}>
                <Typography sx={{ fontSize: '1.5rem' }}>{stat.icon}</Typography>
                <Box>
                  <Typography variant="h5" sx={{ fontWeight: 800, color: stat.color, lineHeight: 1 }}>{stat.value}</Typography>
                  <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.72rem' }}>{stat.label}</Typography>
                </Box>
              </GlassCard>
            </motion.div>
          </Grid>
        ))}
      </Grid>

      {/* Table Card */}
      <GlassCard sx={{ overflow: 'hidden' }} hover={false}>
        {/* Toolbar */}
        <Box sx={{ p: 2.5, display: 'flex', gap: 2, alignItems: 'center', flexWrap: 'wrap', borderBottom: `1px solid ${isDark ? 'rgba(108,99,255,0.1)' : 'rgba(108,99,255,0.08)'}` }}>
          <TextField
            size="small"
            placeholder="Search users..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            slotProps={{
              input: {
                startAdornment: <InputAdornment position="start"><Search sx={{ fontSize: 18, color: 'text.secondary' }} /></InputAdornment>
              }
            }}
            sx={{ minWidth: 220, '& .MuiOutlinedInput-root': { borderRadius: '10px' } }}
          />
          <FormControl size="small" sx={{ minWidth: 110 }}>
            <InputLabel>Role</InputLabel>
            <Select value={roleFilter} onChange={e => setRoleFilter(e.target.value)} label="Role" sx={{ borderRadius: '10px' }}>
              <MenuItem value="all">All Roles</MenuItem>
              <MenuItem value="user">User</MenuItem>
              <MenuItem value="admin">Admin</MenuItem>
            </Select>
          </FormControl>
          <FormControl size="small" sx={{ minWidth: 120 }}>
            <InputLabel>Status</InputLabel>
            <Select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} label="Status" sx={{ borderRadius: '10px' }}>
              <MenuItem value="all">All Status</MenuItem>
              <MenuItem value="active">Active</MenuItem>
              <MenuItem value="suspended">Suspended</MenuItem>
              <MenuItem value="inactive">Inactive</MenuItem>
            </Select>
          </FormControl>
          <Box sx={{ ml: 'auto', display: 'flex', gap: 1 }}>
            <Tooltip title="Refresh"><IconButton size="small"><Refresh sx={{ fontSize: 18 }} /></IconButton></Tooltip>
            <Tooltip title="Export"><IconButton size="small"><Download sx={{ fontSize: 18 }} /></IconButton></Tooltip>
            <Button variant="contained" size="small" startIcon={<PersonAdd />} onClick={() => setDialogOpen(true)}
              sx={{ borderRadius: '10px', background: 'linear-gradient(135deg,#6C63FF,#00D4FF)' }}>
              Add User
            </Button>
          </Box>
        </Box>

        {/* Table */}
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell sx={{ fontWeight: 700, fontSize: '0.78rem', py: 1.5 }}>USER</TableCell>
                <TableCell sx={{ fontWeight: 700, fontSize: '0.78rem', py: 1.5 }}>ROLE</TableCell>
                <TableCell sx={{ fontWeight: 700, fontSize: '0.78rem', py: 1.5 }}>STATUS</TableCell>
                <TableCell sx={{ fontWeight: 700, fontSize: '0.78rem', py: 1.5 }}>FOLLOWERS</TableCell>
                <TableCell sx={{ fontWeight: 700, fontSize: '0.78rem', py: 1.5 }}>TWEETS</TableCell>
                <TableCell sx={{ fontWeight: 700, fontSize: '0.78rem', py: 1.5 }}>JOINED</TableCell>
                <TableCell sx={{ fontWeight: 700, fontSize: '0.78rem', py: 1.5 }}>ACTIONS</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              <AnimatePresence>
                {paginated.map((user, i) => (
                  <motion.tr
                    key={user.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ delay: i * 0.05 }}
                    style={{ display: 'table-row' }}
                  >
                    <TableCell sx={{ py: 1.5 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Avatar sx={{ width: 36, height: 36, fontSize: '0.75rem', background: ROLE_GRADIENTS[user.role], fontWeight: 700 }}>
                          {user.name[0]}
                        </Avatar>
                        <Box>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                            <Typography variant="body2" sx={{ fontWeight: 700, fontSize: '0.82rem' }}>{user.name}</Typography>
                            {user.verified && <WorkspacePremium sx={{ fontSize: 13, color: '#6C63FF' }} />}
                          </Box>
                          <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.7rem' }}>{user.username}</Typography>
                        </Box>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={user.role}
                        size="small"
                        sx={{
                          background: `${ROLE_GRADIENTS[user.role]}30`,
                          color: user.role === 'admin' ? '#6C63FF' : '#00E5A0',
                          fontWeight: 700,
                          fontSize: '0.68rem',
                          height: 22,
                          border: `1px solid ${user.role === 'admin' ? 'rgba(108,99,255,0.3)' : 'rgba(0,229,160,0.3)'}`,
                        }}
                      />
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                        <Box sx={{ width: 7, height: 7, borderRadius: '50%', background: STATUS_COLORS[user.status] }} />
                        <Typography variant="caption" sx={{ fontWeight: 600, color: STATUS_COLORS[user.status], textTransform: 'capitalize', fontSize: '0.75rem' }}>
                          {user.status}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" sx={{ fontSize: '0.82rem', fontWeight: 600 }}>
                        {user.followers >= 1000 ? `${(user.followers / 1000).toFixed(1)}K` : user.followers}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" sx={{ fontSize: '0.82rem' }}>{user.tweets}</Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.72rem' }}>
                        {new Date(user.joinDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', gap: 0.5 }}>
                        <Tooltip title="View Details">
                          <IconButton size="small" onClick={() => openView(user)} sx={{ color: '#6C63FF' }}>
                            <Visibility sx={{ fontSize: 16 }} />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Edit User">
                          <IconButton size="small" onClick={() => openView(user, true)} sx={{ color: '#FFB830' }}>
                            <Edit sx={{ fontSize: 16 }} />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title={user.suspended ? 'Unsuspend' : 'Suspend'}>
                          <IconButton size="small" onClick={() => handleSuspend(user.id)} sx={{ color: user.suspended ? '#00E5A0' : '#FF4D6D' }}>
                            {user.suspended ? <CheckCircle sx={{ fontSize: 16 }} /> : <Block sx={{ fontSize: 16 }} />}
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Delete">
                          <IconButton size="small" onClick={() => handleDelete(user.id)} sx={{ color: '#FF4D6D' }}>
                            <Delete sx={{ fontSize: 16 }} />
                          </IconButton>
                        </Tooltip>
                      </Box>
                    </TableCell>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </TableBody>
          </Table>
        </TableContainer>

        {/* Pagination */}
        <Box sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: `1px solid ${isDark ? 'rgba(108,99,255,0.1)' : 'rgba(108,99,255,0.08)'}` }}>
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
            Showing {page * rowsPerPage + 1}–{Math.min((page + 1) * rowsPerPage, filtered.length)} of {filtered.length} users
          </Typography>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button size="small" variant="outlined" disabled={page === 0} onClick={() => setPage(p => p - 1)}
              sx={{ borderRadius: '8px', minWidth: 'unset', px: 2 }}>
              Prev
            </Button>
            <Button size="small" variant="outlined" disabled={(page + 1) * rowsPerPage >= filtered.length} onClick={() => setPage(p => p + 1)}
              sx={{ borderRadius: '8px', minWidth: 'unset', px: 2 }}>
              Next
            </Button>
          </Box>
        </Box>
      </GlassCard>

      {/* View / Edit User Dialog */}
      <Dialog open={viewDialog} onClose={() => setViewDialog(false)} maxWidth="sm" fullWidth
        slotProps={{
          paper: {
            sx: {
              borderRadius: '20px',
              background: isDark ? 'rgba(18,20,42,0.97)' : 'rgba(255,255,255,0.97)',
              backdropFilter: 'blur(30px)',
              border: '1px solid rgba(108,99,255,0.2)',
            }
          }
        }}>
        <DialogTitle sx={{ fontWeight: 700 }}>{editMode ? '✏️ Edit User' : '👤 User Details'}</DialogTitle>
        <DialogContent>
          {selectedUser && (
            <Box sx={{ pt: 1 }}>
              <Box sx={{ display: 'flex', gap: 2, mb: 3, alignItems: 'center' }}>
                <Avatar sx={{ width: 64, height: 64, fontSize: '1.3rem', background: ROLE_GRADIENTS[selectedUser.role], fontWeight: 700 }}>
                  {selectedUser.name[0]}
                </Avatar>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>{selectedUser.name}</Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>{selectedUser.email}</Typography>
                  <Chip label={selectedUser.role} size="small" sx={{ mt: 0.5, background: 'rgba(108,99,255,0.15)', color: 'primary.main', fontWeight: 600 }} />
                </Box>
              </Box>
              {editMode ? (
                <Grid container spacing={2}>
                  <Grid size={6}><TextField fullWidth label="Full Name" defaultValue={selectedUser.name} size="small" /></Grid>
                  <Grid size={6}><TextField fullWidth label="Username" defaultValue={selectedUser.username} size="small" /></Grid>
                  <Grid size={12}><TextField fullWidth label="Email" defaultValue={selectedUser.email} size="small" /></Grid>
                  <Grid size={6}>
                    <FormControl fullWidth size="small">
                      <InputLabel>Role</InputLabel>
                      <Select defaultValue={selectedUser.role} label="Role">
                        <MenuItem value="user">User</MenuItem>
                        <MenuItem value="admin">Admin</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>
                  <Grid size={6}>
                    <FormControl fullWidth size="small">
                      <InputLabel>Status</InputLabel>
                      <Select defaultValue={selectedUser.status} label="Status">
                        <MenuItem value="active">Active</MenuItem>
                        <MenuItem value="suspended">Suspended</MenuItem>
                        <MenuItem value="inactive">Inactive</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>
                  <Grid size={12}>
                    <FormControlLabel control={<Switch defaultChecked={selectedUser.verified} />} label="Verified Account" />
                  </Grid>
                </Grid>
              ) : (
                <Grid container spacing={2}>
                  {[
                    { label: 'Username', value: selectedUser.username },
                    { label: 'Status', value: selectedUser.status },
                    { label: 'Followers', value: selectedUser.followers.toLocaleString() },
                    { label: 'Tweets', value: selectedUser.tweets },
                    { label: 'Joined', value: selectedUser.joinDate },
                    { label: 'Verified', value: selectedUser.verified ? 'Yes ✅' : 'No' },
                  ].map(item => (
                    <Grid size={6} key={item.label}>
                      <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block' }}>{item.label}</Typography>
                      <Typography variant="body2" sx={{ fontWeight: 700 }}>{item.value}</Typography>
                    </Grid>
                  ))}
                </Grid>
              )}
            </Box>
          )}
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setViewDialog(false)} sx={{ borderRadius: '10px' }}>Close</Button>
          {editMode && (
            <Button variant="contained" onClick={() => setViewDialog(false)}
              sx={{ borderRadius: '10px', background: 'linear-gradient(135deg,#6C63FF,#00D4FF)' }}>
              Save Changes
            </Button>
          )}
        </DialogActions>
      </Dialog>

      {/* Add User Dialog */}
      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="sm" fullWidth
        slotProps={{
          paper: {
            sx: {
              borderRadius: '20px',
              background: isDark ? 'rgba(18,20,42,0.97)' : 'rgba(255,255,255,0.97)',
              backdropFilter: 'blur(30px)',
              border: '1px solid rgba(108,99,255,0.2)',
            }
          }
        }}>
        <DialogTitle sx={{ fontWeight: 700 }}>➕ Add New User</DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ pt: 1 }}>
            <Grid size={6}><TextField fullWidth label="Full Name" size="small" /></Grid>
            <Grid size={6}><TextField fullWidth label="Username" size="small" /></Grid>
            <Grid size={12}><TextField fullWidth label="Email" type="email" size="small" /></Grid>
            <Grid size={6}><TextField fullWidth label="Password" type="password" size="small" /></Grid>
            <Grid size={6}>
              <FormControl fullWidth size="small">
                <InputLabel>Role</InputLabel>
                <Select defaultValue="user" label="Role">
                  <MenuItem value="user">User</MenuItem>
                  <MenuItem value="admin">Admin</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid size={12}>
              <FormControlLabel control={<Switch />} label="Verified Account" />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setDialogOpen(false)} sx={{ borderRadius: '10px' }}>Cancel</Button>
          <Button variant="contained" onClick={() => setDialogOpen(false)}
            sx={{ borderRadius: '10px', background: 'linear-gradient(135deg,#6C63FF,#00D4FF)' }}>
            Create User
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default UsersPage;
