import { Routes } from '@angular/router';
import { ConferenceList } from './components/conference-list/conference-list';
import { NotificationList } from './components/notification-list/notification-list';    
import { FriendsList } from './components/friends-list/friends-list';
import { ProfileUser } from './components/profile-user/profile-user';
import { Errorpage } from './components/errorpage/errorpage';
import {Inscription} from './components/inscription/inscription';

export const routes: Routes = [
    { path: '', redirectTo: '/conference-list', pathMatch: 'full' },
    { path: 'profile', component: ProfileUser },
    {
        path: 'conference-list',
        component: ConferenceList,
        children: [
            { path: 'inscription/:id', component: Inscription },
        ],
    },
    { path: 'friends-list', component: FriendsList },
    { path: 'inscription/:id', component: Inscription },
    { path: 'notifications', component: NotificationList },
    {path : '**', component:Errorpage},

];
