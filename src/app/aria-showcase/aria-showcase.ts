import { JsonPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { Tab, TabContent, TabList, TabPanel, Tabs } from '@angular/aria/tabs';
import { Toolbar, ToolbarWidget, ToolbarWidgetGroup } from '@angular/aria/toolbar';

@Component({
  selector: 'app-aria-showcase',
  templateUrl: './aria-showcase.html',
  styleUrl: './aria-showcase.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    JsonPipe,
    Tabs,
    TabList,
    Tab,
    TabPanel,
    TabContent,
    Toolbar,
    ToolbarWidget,
    ToolbarWidgetGroup,
  ],
})
export class AriaShowcaseComponent {
  selectedTab = signal('overview');
  toolbarValues = signal<string[]>(['left']);
}
